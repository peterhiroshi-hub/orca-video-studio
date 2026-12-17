/* Bundled offline from IcestoneTech/video-studio-core@c40f20e52d73e9434c3722e76c3987d998444e8d (@ovs/workbench-ui) */
import { r as n, j as e } from "./react-vendor.js";
import { ap as ht, aq as bt, ar as vt, as as Ue, at as xt, au as Ae, av as Ye, aw as gt, ax as jt, ay as Nt, ag as yt, ao as ft, an as Ct, ac as kt, az as wt, aA as It, aB as St, aC as _t, aD as Me, a5 as Et } from "./core-schema.js";
import { u as Ot, b as Mt, a as $t, S as Tt, N as Rt } from "./workbench-components.js";
const Ft = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function es({
  open: s,
  locale: l,
  projectName: d,
  orcaHostProbe: p,
  orcaConnection: c,
  orcaGroupTitle: r,
  discoveredBots: f,
  boundProjectPath: I,
  probing: N,
  onClose: b,
  onRecheckHost: x,
  onOpenOrcaApp: C,
  onImportTeam: u,
  onBindAndWatchProject: A,
  onCopyText: P
}) {
  const [_, M] = n.useState(null), [R, z] = n.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const v = p?.status ?? "not_installed", y = p?.installPluginCommand ?? ht, k = I ?? c?.boundProjectPath ?? null, g = c?.liveSyncPhase ?? (k ? "watching" : "unbound"), T = f.filter((j) => j.origin === "orca_real_bot"), F = T.filter((j) => j.signals.explicitProjectBinding || j.linkState === "linked_ready"), w = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void C().then(M),
      children: "在 Orca 中打开"
    }
  ), W = async () => {
    const j = await P(y);
    M(
      j ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${y}`
    );
  }, ee = async () => {
    let j = k;
    if (j || (j = await A()), !j) return;
    const Y = j, G = bt({
      projectFilePath: Y,
      projectName: d,
      userIntentZh: R.trim() || "请四位 Bot 协同优化当前视频工程"
    }), Q = await P(G);
    M(
      Q ? `已复制多 Bot 协作指令（已嵌入工程路径：${Y}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": l === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": v,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: l === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: p?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
        v === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
                onClick: () => void W(),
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
              disabled: N,
              onClick: x,
              children: N ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        v === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            w,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: N,
                onClick: x,
                children: N ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        v === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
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
                onClick: () => void W(),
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
              disabled: N,
              onClick: x,
              children: N ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        v === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: F.length > 0 ? Ft[g] ?? g : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${T.length} 位本机/远端真实 Bot` }),
          r?.trim() && /* @__PURE__ */ e.jsx("small", { role: "note", className: "aio-muted-text ovs-group-boundary-note", "data-testid": "orca-popover-group-boundary-note", children: l === "zh-CN" ? `已绑定 Orca 协作群「${r}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，指令通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${r}": Video Studio syncs live teammate progress from same-group side chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
          F.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: F.map((j) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: j.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: j.isRemoteHost ? `远端 · ${j.hostLabel ?? j.server?.name ?? j.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: j.paused ? "暂停" : j.linkState === "linked_ready" && p?.runtimeReachable ? "在线" : "待命" })
          ] }, j.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: k ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: R,
                onChange: (j) => z(j.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            w,
            F.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: u, children: "导入 Orca 团队" }),
            !k && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  A().then((j) => {
                    j && M(`已绑定并开启 Live Sync：${j}`);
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
        _ && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: _ })
      ]
    }
  );
}
const Lt = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, qe = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function At(s, l) {
  const d = s instanceof Error ? s.message : typeof s == "string" ? s : s != null ? String(s) : "", p = `${l ?? ""} ${d}`.replace(/`/g, "").trim(), c = p.toUpperCase(), r = p.toLowerCase();
  if (c.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (c.includes("UNTRUSTED_REPO_PATH") || c.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (c.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (c.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (c.includes("AUTH_REQUIRED") || r.includes("not logged into any github hosts") || r.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (c.includes("REMOTE_CONFLICT") || r.includes("non-fast-forward") || r.includes("fetch first") || r.includes("updates were rejected") || r.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (c.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (c.includes("INVALID_BRANCH_NAME"))
    return r.includes("directly from") || r.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (c.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (c.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (c.includes("ETIMEDOUT") || c.includes("ECONNREFUSED") || r.includes("timed out") || r.includes("timeout") || r.includes("could not resolve host") || r.includes("failed to connect") || r.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (c.includes("GH_COMMAND_FAILED") || c.includes("GIT_COMMAND_FAILED"))
    return r.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const f = d.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !f || qe.test(f) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : f;
}
function we(s, l) {
  const d = l.repoSlug.trim(), p = l.commitMessage.trim(), c = l.branchName.trim();
  switch (s) {
    case "init_backup":
      return {
        ...p ? { commitMessage: p } : {},
        ...d ? { repoFullName: d } : {}
      };
    case "connect_repo":
      return {
        ...d ? { repoFullName: d } : {},
        ...p ? { commitMessage: p } : {}
      };
    case "commit_version":
      return {
        ...p ? { commitMessage: p } : {}
      };
    case "create_variant_branch":
      return {
        branchName: c || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: p || "剪辑方案评审 PR"
      };
  }
}
function ts({
  open: s,
  locale: l,
  githubBinding: d,
  boundProjectPath: p,
  busy: c,
  statusMessage: r,
  onClose: f,
  onBindProject: I,
  onRunAction: N
}) {
  const [b, x] = n.useState(d?.repoFullName ?? ""), [C, u] = n.useState("variant/warm-cut"), [A, P] = n.useState("保存当前剪辑版本"), _ = n.useRef(d?.repoFullName);
  if (n.useEffect(() => {
    const k = d?.repoFullName;
    k && k !== _.current && (_.current = k, x((g) => g.trim().length === 0 ? k : g));
  }, [d?.repoFullName]), !s) return null;
  const M = d?.status ?? "not_connected", R = d?.pendingChangeSummary ?? [], z = {
    repoSlug: b,
    commitMessage: A,
    branchName: C
  }, v = d?.repoFullName ? `ovs-offline://github.com/${d.repoFullName}` : null, y = r ? qe.test(r) ? At(r) : r.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": l === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": M,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: l === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Lt[M] ?? M })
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
        M === "auth_required" && /* @__PURE__ */ e.jsxs(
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
        !p && /* @__PURE__ */ e.jsxs(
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
                I && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: c,
                    onClick: () => void I(),
                    children: c ? "正在打开保存框…" : "保存独立工程目录"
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
          p && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: p,
                children: p
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: d?.repoFullName ?? "未关联" })
          ] }),
          v && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: v })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: d?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              R.length,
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
                value: b,
                onChange: (k) => x(k.target.value)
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
                value: A,
                onChange: (k) => P(k.target.value)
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
                value: C,
                onChange: (k) => u(k.target.value)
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
              disabled: c,
              onClick: () => N(
                "init_backup",
                we("init_backup", z)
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
              disabled: c,
              onClick: () => N(
                "connect_repo",
                we("connect_repo", z)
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
              disabled: c,
              onClick: () => N(
                "commit_version",
                we("commit_version", z)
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
              disabled: c,
              onClick: () => N(
                "create_variant_branch",
                we("create_variant_branch", z)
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
              disabled: c,
              onClick: () => N(
                "open_review_pr",
                we("open_review_pr", z)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        y && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: y
          }
        )
      ]
    }
  );
}
function ss({
  open: s,
  locale: l,
  revision: d,
  invariantsValid: p,
  boundProjectPath: c,
  diagnostics: r,
  statusNote: f,
  onClose: I,
  onOpenProjectFile: N,
  onNewProject: b,
  onSaveProjectFile: x,
  onSaveProjectFileAs: C,
  onOpenModelSettings: u
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": l === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: l === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: I,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          b && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: b,
              children: "新建工程"
            }
          ),
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: N,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: x,
              children: "保存工程"
            }
          ),
          C && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: C,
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
                I(), u();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: c ?? "未保存到磁盘" })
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
            /* @__PURE__ */ e.jsx("span", { children: p ? "正常" : "需要修复" })
          ] }),
          r && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: r.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: r.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                r.platform,
                " / ",
                r.arch
              ] })
            ] })
          ] })
        ] }),
        f && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: f })
      ]
    }
  ) : null;
}
const zt = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ze = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function as({
  project: s,
  open: l,
  initialFormat: d = "otio",
  manifests: p = s.exportManifests,
  outputDir: c = ".work/renders",
  overlayAssets: r,
  captureOverlayAssets: f,
  provider: I,
  onClose: N,
  onPlanExport: b,
  hostAdapter: x
}) {
  const [C, u] = n.useState(d), [A, P] = n.useState(!0), [_, M] = n.useState(!0), [R, z] = n.useState(
    "relative"
  ), [v, y] = n.useState("h264_videotoolbox"), [k, g] = n.useState(!1), [T, F] = n.useState("mp4"), [w, W] = n.useState(null), [ee, j] = n.useState(!1), [Y, G] = n.useState(!1), [Q, X] = n.useState(""), [q, B] = n.useState(), K = n.useRef(), E = C === "local-render", se = !!x?.runLocalFfmpegExport, U = E ? x?.runLocalFfmpegExport : void 0, i = Ot(s, l && U ? x?.resolveMediaPlaybackUrl : void 0), [ae, oe] = n.useState(), he = ae === s.revision;
  n.useEffect(() => {
    oe(void 0), B(void 0);
  }, [l, s.id, E]);
  const V = i.pending || i.empty || !!i.missing.length && !he, J = v === "prores_ks" ? "mov" : T, te = n.useMemo(() => ({
    videoCodec: v,
    container: J,
    audioCodec: v === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${s.revision}.${J}`
  }), [J, s.revision, v]), ne = v === "prores_ks" && k, ve = n.useMemo(
    () => Mt(s, C, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: _, mediaPathMode: R },
      localRender: te,
      alphaMode: ne ? "straight" : "none",
      outputDir: c,
      overlayAssets: r,
      // Only the main process can supply authorized media and temporary stills.
      provider: U ? null : I
    }),
    [
      s,
      C,
      U,
      A,
      _,
      R,
      te,
      ne,
      c,
      r,
      I
    ]
  ), [le, de] = n.useState(
    null
  ), [re, ce] = n.useState(!1);
  n.useEffect(() => {
    if (!l || U || C !== "local-render" || !f || r) {
      de(null), ce(!1);
      return;
    }
    let h = !1;
    const O = typeof AbortController < "u" ? new AbortController() : null;
    return de(null), ce(!0), $t(s, C, {
      otio: { includeTakeCandidates: A },
      fcpxml: { includeSubtitles: _, mediaPathMode: R },
      localRender: te,
      alphaMode: ne ? "straight" : "none",
      outputDir: c,
      captureOverlayAssets: f,
      ...O ? { signal: O.signal } : {},
      provider: I
    }).then((Z) => {
      h || O?.signal.aborted || de(Z);
    }).catch(() => {
      h || O?.signal.aborted || de(null);
    }).finally(() => {
      h || O?.signal.aborted || ce(!1);
    }), () => {
      h = !0, O?.abort();
    };
  }, [
    l,
    s,
    C,
    A,
    _,
    R,
    te,
    U,
    ne,
    c,
    r,
    f,
    I
  ]);
  const H = le ?? ve;
  n.useEffect(() => x?.onLocalFfmpegExportProgress?.(({ jobId: h, percent: O }) => {
    K.current?.id === h && Number.isFinite(O) && W((Z) => Z === null ? null : Math.max(Z, Math.min(O, 100)));
  }), [x]);
  const me = async () => {
    if (!(!b || Y)) {
      G(!0), X("");
      try {
        E ? (await b(C, {
          localRender: te,
          alphaMode: ne ? "straight" : "none",
          outputDir: c,
          overlayAssets: r
        }), X("已生成离线导出方案。")) : await b(C);
      } catch {
        X("无法保存导出方案，请重试。");
      } finally {
        G(!1);
      }
    }
  }, ue = () => {
    K.current && (j(!0), K.current.abort.abort(), x?.cancelLocalFfmpegExport?.(K.current.id).catch(() => {
    }));
  }, fe = async () => {
    if (!U || K.current || V) return;
    const h = crypto.randomUUID(), O = new AbortController();
    K.current = { id: h, abort: O }, W(0), B(void 0);
    try {
      const Z = {
        ...te,
        container: J,
        videoCodec: v,
        outputFileName: te.outputFileName,
        audioCodec: te.audioCodec,
        width: s.settings.width,
        height: s.settings.height,
        fps: s.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ie = r ?? await f?.(s, Z, { outputDir: c, signal: O.signal });
      O.signal.throwIfAborted(), B(await U({
        jobId: h,
        project: s,
        spec: Z,
        overlayAssets: ie,
        includeSubtitles: _,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: he && !!i.missing.length,
        alphaMode: ne ? "straight" : "none"
      }));
    } catch (Z) {
      B(O.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: Z instanceof Error ? Z.message : "导出失败。" });
    } finally {
      K.current = void 0, W(null), j(!1);
    }
  };
  return l ? /* @__PURE__ */ e.jsx(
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
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      s.settings.width,
                      " × ",
                      s.settings.height,
                      " ·",
                      " ",
                      s.settings.fps,
                      " 帧/秒 · 版本 ",
                      s.revision,
                      " ·",
                      " ",
                      p.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    re && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${U && V ? "" : H.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: U && V ? i.pending ? "检查素材" : "待绑定素材" : H.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    N && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: N,
                        disabled: w !== null,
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
                children: Tt.map((h) => {
                  const O = h.format === C;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": O,
                      className: `btn ${O ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        u(h.format), X("");
                      },
                      disabled: w !== null || Y,
                      children: h.format === "local-render" ? "MP4 / MOV" : h.label
                    },
                    h.format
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
                  C === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: A,
                        onChange: (h) => P(h.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  U && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: _,
                          disabled: w !== null,
                          onChange: (h) => M(h.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    i.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !i.pending && !!i.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        i.missing.map((h) => h.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: he,
                            disabled: w !== null,
                            onChange: (h) => oe(h.target.checked ? s.revision : void 0)
                          }
                        ),
                        " ",
                        i.draftLabel
                      ] })
                    ] })
                  ] }),
                  C === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: _,
                          onChange: (h) => M(h.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ze,
                          value: R,
                          onChange: (h) => z(
                            h.target.value === "absolute" ? "absolute" : "relative"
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
                  E && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ze,
                          value: J,
                          disabled: v === "prores_ks" || w !== null,
                          onChange: (h) => F(h.target.value === "mov" ? "mov" : "mp4"),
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
                          style: ze,
                          value: v,
                          disabled: w !== null,
                          onChange: (h) => y(
                            h.target.value
                          ),
                          children: zt.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.value, children: h.label }, h.value))
                        }
                      )
                    ] }),
                    v === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: k,
                          disabled: w !== null,
                          onChange: (h) => g(h.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !E && H.metrics.map((h) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                h.label,
                ": ",
                h.value
              ] }, h.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                H.fileName
              ] })
            ] }),
            (E ? !se : H.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: E ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : H.warnings.map((h, O) => /* @__PURE__ */ e.jsx("div", { children: h }, O))
              }
            ),
            H.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: E ? "导出参数无效，请检查项目和所选格式。" : H.validationIssues.map((h, O) => /* @__PURE__ */ e.jsx("div", { children: h }, O))
              }
            ),
            !E && /* @__PURE__ */ e.jsx(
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
                children: H.content
              }
            ),
            U && w !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: w, max: 100 }),
              " ",
              w,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: ee, onClick: ue, children: ee ? "正在取消…" : "取消导出" })
            ] }),
            U && q && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: q.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: q.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (q.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                q.durationSeconds.toFixed(2),
                " 秒 · ",
                q.width,
                " × ",
                q.height
              ] }),
              x?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                x?.revealExportedFile?.(q.outputPath).catch((h) => {
                  B({ ok: !1, code: "REVEAL_FAILED", message: h instanceof Error ? h.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : q.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: Q ? /* @__PURE__ */ e.jsx("span", { role: "status", children: Q }) : E ? se ? "桌面端视频导出" : "离线导出方案" : `${H.title} (${H.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: U ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: V || !H.validationValid || w !== null,
                      onClick: () => void fe(),
                      children: [
                        "导出 ",
                        J.toUpperCase()
                      ]
                    }
                  ) : b && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !H.validationValid || Y || re,
                      onClick: () => void me(),
                      children: E ? "生成离线导出方案" : `生成 ${C.toUpperCase()} 导出方案`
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
const Pe = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Ze = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Xe(s, l) {
  const d = l && Object.hasOwn(Ze, l) ? Ze[l] : void 0;
  return s === void 0 || s > 100 || !d ? "报价未知" : `$${s}/${d}`;
}
const Bt = [void 0, "video", "image", "audio", "3d"], $e = { limit: 5, includePricing: !0 }, Dt = Object.entries(vt).map(([s, l]) => `$${l.toFixed(2)}/s ${s}`).join(" · ");
function Qe({ endpointId: s }) {
  const l = Ue(s);
  return l ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Dt }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      l !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        xt,
        "s 长镜头"
      ] }),
      (l === "reference-to-video" || l === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Pt(s, l) {
  const d = l.endpointId;
  if (s.enabledModelIds.includes(d))
    return {
      enabledModelIds: s.enabledModelIds.filter((r) => r !== d),
      customFalEndpoints: s.customFalEndpoints.filter((r) => r.modelId !== d)
    };
  const p = Ye.some((r) => r.modelId === d) || s.customFalEndpoints.some((r) => r.modelId === d), c = {
    modelId: d,
    displayName: l.displayName,
    modality: l.modality,
    category: l.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: l.category === "image-to-video",
    ...l.unitPriceUsd !== void 0 ? { unitPriceUsd: l.unitPriceUsd } : {},
    pricingUnit: l.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: gt(l.unitPriceUsd, l.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: l.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...s.enabledModelIds, d],
    customFalEndpoints: p ? s.customFalEndpoints : [...s.customFalEndpoints, c]
  };
}
function Ut({ search: s, modelPool: l, updateModelPool: d }) {
  const [p, c] = n.useState(""), [r, f] = n.useState($e), [I, N] = n.useState(() => ({
    result: Ae($e),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: b } = I, [x, C] = n.useState(!1);
  return n.useEffect(() => {
    let u = !0;
    const A = s ?? Ae;
    return C(!0), Promise.resolve().then(() => A(r)).catch(() => Ae(r)).then((P) => {
      u && (N((_) => {
        const M = !!r.cursor && _.result.source === P.source, R = new Set(M ? _.visitedCursors : []);
        r.cursor && R.add(r.cursor);
        const z = new Map(M ? _.result.models.map((y) => [y.endpointId, y]) : []);
        for (const y of P.models.slice(0, r.limit ?? 10)) z.set(y.endpointId, y);
        const v = P.hasMore && P.nextCursor && !R.has(P.nextCursor) ? P.nextCursor : null;
        return {
          result: { ...P, models: [...z.values()], nextCursor: v, hasMore: v !== null },
          visitedCursors: R
        };
      }), C(!1));
    }), () => {
      u = !1;
    };
  }, [r, s]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (u) => {
      u.preventDefault(), f({ ...$e, q: p.trim(), modality: r.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Bt.map((u) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${r.modality === u ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": r.modality === u,
          onClick: () => f({ ...$e, q: p.trim(), modality: u }),
          children: u ? Pe[u] : "全部"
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
          value: p,
          onChange: (u) => c(u.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: x ? "正在搜索…" : b.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      b.models.map((u) => {
        const A = l.enabledModelIds.includes(u.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${u.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: u.endpointId, children: u.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Pe[u.modality] }),
            u.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: u.licenseType }),
            !Ue(u.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Xe(u.unitPriceUsd, u.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Qe, { endpointId: u.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => d(Pt(l, u)),
              children: A ? "移出" : "加入并启用"
            }
          )
        ] }) }, u.endpointId);
      }),
      !x && b.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    b.hasMore && b.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: x,
        onClick: () => f({ ...r, cursor: b.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Ht(s) {
  return s.ready ? "已就绪" : s.skillInstalled ? "仅 Skill 已装" : s.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Gt({ probe: s, copyText: l }) {
  const [d, p] = n.useState(0), [c, r] = n.useState(), [f, I] = n.useState();
  n.useEffect(() => {
    if (!s) return;
    let b = !0;
    return r(void 0), Promise.resolve().then(() => s()).then(
      (x) => {
        b && r(x.engines);
      },
      () => {
        b && r(null);
      }
    ), () => {
      b = !1;
    };
  }, [s, d]), n.useEffect(() => {
    if (!f) return;
    const b = setTimeout(() => I(void 0), 2e3);
    return () => clearTimeout(b);
  }, [f]);
  const N = async (b) => {
    let x = !1;
    try {
      l ? x = await l(b) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(b), x = !0);
    } catch {
    }
    I({ copied: x });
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
          disabled: c === void 0,
          onClick: () => p((b) => b + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !s && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    s && c === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    jt.map((b) => {
      const x = s ? c?.find(({ engineId: C }) => C === b.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: b.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          s && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${x?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: x ? Ht(x) : c === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: b.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: b.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${b.engineId}`,
              "aria-label": `复制 ${b.displayName} 安装命令`,
              onClick: () => void N(b.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, b.engineId);
    }),
    !c?.some(({ ready: b }) => b) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Nt }),
    f && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${f.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: f.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Vt = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Be = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, De = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Kt(s) {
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
function os({
  open: s,
  locale: l,
  modelPoolConfig: d = Ct,
  budgetGuard: p = yt,
  costLedger: c = [],
  cycleSpentUsd: r,
  currentRunSpentUsd: f = 0,
  initialVaultRecords: I,
  initialEncryptionAvailable: N = !1,
  onClose: b,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: C,
  onListVaultSecrets: u,
  onSearchFalModels: A,
  onProbeExternalCodeVideoEngines: P,
  onCopyText: _,
  onUpsertVaultSecret: M,
  onDeleteVaultSecret: R,
  onVerifyVaultSecret: z
}) {
  const [v, y] = n.useState("fal"), [k, g] = n.useState(I ?? []), [T, F] = n.useState(
    N
  ), [w, W] = n.useState(""), [ee, j] = n.useState(!1), [Y, G] = n.useState(null), Q = !!(u && M), X = Q && T, [q, B] = n.useState(!1), [K, E] = n.useState(""), [se, U] = n.useState(""), [i, ae] = n.useState(
    "video"
  ), [oe, he] = n.useState("0.28"), [V, J] = n.useState(
    null
  ), [te, ne] = n.useState(
    p.runCostCapUsd.toFixed(2)
  ), [ve, le] = n.useState(
    p.projectCostCapUsd.toFixed(2)
  ), [de, re] = n.useState(
    p.cycleCostCapUsd.toFixed(2)
  ), [ce, H] = n.useState(
    p.cyclePeriod
  ), [me, ue] = n.useState(null);
  n.useEffect(() => {
    ne(p.runCostCapUsd.toFixed(2)), le(p.projectCostCapUsd.toFixed(2)), re(p.cycleCostCapUsd.toFixed(2)), H(p.cyclePeriod);
  }, [
    p.runCostCapUsd,
    p.projectCostCapUsd,
    p.cycleCostCapUsd,
    p.cyclePeriod
  ]), n.useEffect(() => {
    if (!s || !u) return;
    let o = !0;
    return u().then((S) => {
      o && (F(S.encryptionAvailable), g(S.records));
    }).catch(() => {
    }), () => {
      o = !1;
    };
  }, [s, u]);
  const fe = n.useMemo(
    () => ft(
      d.customFalEndpoints,
      Ye
    ),
    [d.customFalEndpoints]
  ), h = n.useMemo(
    () => kt(c),
    [c]
  ), O = Math.max(r ?? 0, h), Z = n.useMemo(
    () => wt({
      budgetGuard: p,
      runSpentUsd: f,
      projectSpentUsd: h,
      cycleSpentUsd: O
    }),
    [p, f, h, O]
  );
  if (!s) return null;
  const ie = k.find((o) => o.providerId === v) ?? null, be = async () => {
    if (!u) return;
    const o = await u();
    F(o.encryptionAvailable), g(o.records);
  }, xe = async () => {
    if (!X || !M) return;
    const o = w.trim();
    if (!o) {
      G("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    j(!0), G(null);
    try {
      const S = await M({
        providerId: v,
        rawApiKey: o
      });
      W(""), G(S.messageZh), S.ok && S.record ? g(($) => [
        ...$.filter((L) => L.providerId !== S.record.providerId),
        S.record
      ]) : await be();
    } finally {
      j(!1);
    }
  }, Re = async () => {
    if (!z) {
      G("当前预览环境未连接连通性测试通道。");
      return;
    }
    j(!0), G(null);
    try {
      const o = await z(v);
      G(o.messageZh), o.record ? g((S) => [
        ...S.filter(($) => $.providerId !== o.record.providerId),
        o.record
      ]) : await be();
    } finally {
      j(!1);
    }
  }, Fe = async () => {
    if (R) {
      j(!0), G(null);
      try {
        await R(v), g(
          (o) => o.filter((S) => S.providerId !== v)
        ), W(""), G(`已清除 ${v} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        j(!1);
      }
    }
  }, Le = (o) => {
    const $ = d.enabledModelIds.includes(o) ? d.enabledModelIds.filter((L) => L !== o) : [...d.enabledModelIds, o];
    x({ enabledModelIds: $ });
  }, Ce = () => {
    J(null);
    const o = K.trim().toLowerCase();
    if (!It(o)) {
      J(
        `端点 ID 格式需为 ${De}。`
      );
      return;
    }
    const S = Number(oe);
    if (!Number.isFinite(S) || S < 0 || S > 100) {
      J("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const $ = St.parse({
      modelId: o,
      displayName: se.trim() || `自定义 · ${o}`,
      modality: i,
      isCustomEndpoint: !0,
      supportsImageToVideo: i === "video",
      estimatedUnitCostUsd: S,
      typicalLatencySec: i === "video" ? 30 : 6,
      strengthTags: i === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), L = [
      ...d.customFalEndpoints.filter(
        (_e) => _e.modelId !== $.modelId
      ),
      $
    ], Se = d.enabledModelIds.includes($.modelId) ? d.enabledModelIds : [...d.enabledModelIds, $.modelId];
    x({
      customFalEndpoints: L,
      enabledModelIds: Se
    }), E(""), U(""), B(!1);
  }, ge = (o) => {
    x(o === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : o === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, je = () => {
    const o = Number(te), S = Number(ve), $ = Number(de), L = _t.safeParse({
      ...p,
      runCostCapUsd: o,
      projectCostCapUsd: S,
      cycleCostCapUsd: $,
      cyclePeriod: ce,
      autoFallbackToAskOnCap: !0
    });
    if (!L.success) {
      ue({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    C(L.data), ue({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${L.data.runCostCapUsd.toFixed(2)} / 工程 $${L.data.projectCostCapUsd.toFixed(2)} / ${Be[L.data.cyclePeriod]} $${L.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ie = d.defaultDispatchMode === "single" ? "single" : d.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ne = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Z.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Z.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Be[Z.cyclePeriod]}）`,
      usage: Z.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": l === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: l === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: b,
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
                      children: Q ? T ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                Q && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Vt.map((o) => {
                    const S = k.find(($) => $.providerId === o.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": v === o.id,
                        "data-testid": `vault-provider-tab-${o.id}`,
                        className: `ovs-provider-tab ${v === o.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          y(o.id), W(""), G(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: o.labelZh }),
                          S && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      o.id
                    );
                  }) }),
                  ie ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${ie.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: ie.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: ie.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const o = Kt(
                            ie.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${o.tone}`,
                              "data-testid": "vault-verify-status",
                              children: o.text
                            }
                          );
                        })()
                      ]
                    }
                  ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                    "当前未配置 ",
                    v,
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
                        placeholder: v === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${v} API Key（硬件加密，永不写入工程文件）`,
                        value: w,
                        disabled: !X || ee,
                        onChange: (o) => W(o.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !X || ee,
                        onClick: () => void xe(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !z || ee,
                        onClick: () => void Re(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !R || ee || !ie,
                        onClick: () => void Fe(),
                        children: "清除"
                      }
                    )
                  ] }),
                  Y && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: Y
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
                        onChange: (o) => x({
                          preferMotionGraphicForGraphics: o.target.checked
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
                      ].map((o) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${o.id}`,
                          className: `ovs-mode-pill ${Ie === o.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => ge(o.id),
                          children: o.label
                        },
                        o.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: fe.map((o) => {
                  const S = Ue(o.modelId), $ = d.enabledModelIds.includes(
                    o.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${$ ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${o.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: $,
                            onChange: () => Le(o.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: o.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Pe[o.modality],
                              o.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: o.modelId,
                                children: o.modelId
                              }
                            ),
                            !S && /* @__PURE__ */ e.jsxs("span", { children: [
                              Xe(
                                o.unitPriceUsd ?? o.estimatedUnitCostUsd ?? void 0,
                                o.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              o.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(Qe, { endpointId: o.modelId })
                        ] })
                      ]
                    },
                    o.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${De}`,
                      onClick: () => {
                        B((o) => !o), J(null);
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
                          placeholder: De,
                          value: K,
                          onChange: (o) => E(o.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: se,
                          onChange: (o) => U(o.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: i,
                          onChange: (o) => ae(o.target.value),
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
                          value: oe,
                          onChange: (o) => he(o.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ce,
                          children: "确认添加"
                        }
                      ),
                      V && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: V })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Ut,
            {
              search: A,
              modelPool: d,
              updateModelPool: x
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
                      children: ["daily", "weekly", "monthly"].map((o) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${o}`,
                          className: `ovs-mode-pill ${ce === o ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => H(o),
                          children: Be[o]
                        },
                        o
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
                        value: te,
                        onChange: (o) => ne(o.target.value)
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
                        value: ve,
                        onChange: (o) => le(o.target.value)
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
                        value: de,
                        onChange: (o) => re(o.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: je,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                me && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: me.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: me.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ne.map(({ key: o, labelZh: S, usage: $ }) => {
                  const L = Math.min(100, Math.round($.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${o}`,
                      "data-tone": $.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: S }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            $.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            $.capUsd.toFixed(2),
                            " · 剩余 $",
                            $.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${$.tone}`,
                            style: { width: `${L}%` }
                          }
                        ) })
                      ]
                    },
                    o
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Gt, { probe: P, copyText: _ })
        ] })
      ] })
    }
  );
}
function ns({
  open: s,
  locale: l,
  discoveredBots: d,
  defaultResponderBotId: p,
  probeDurationMs: c,
  refreshing: r = !1,
  statusMessage: f = null,
  statusTone: I = "info",
  handoffPromptText: N = null,
  autoExpandPrompt: b = !1,
  onClose: x,
  onRefresh: C,
  onAuthorizeBot: u,
  onSetDefaultLead: A,
  onProposeNewBot: P,
  onCopyPrompt: _
}) {
  const [M, R] = n.useState(!1), [z, v] = n.useState(!1), [y, k] = n.useState(b), [g, T] = n.useState(b);
  b && !g ? (T(!0), k(!0)) : !b && g && T(!1);
  const [F, w] = n.useState("idle"), [W, ee] = n.useState("VideoDirectorBot"), [j, Y] = n.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (n.useEffect(() => {
    w("idle");
  }, [N]), !s) return null;
  const G = Array.isArray(d) ? d : [], Q = G.filter((i) => i.origin === "orca_real_bot"), X = Q.filter(
    (i) => i.linkState === "linked_ready" || i.linkState === "needs_mcp_setup"
  ), q = Q.filter(
    (i) => i.linkState === "capable_unbound"
  ), B = Q.filter(
    (i) => i.linkState === "unrelated_hidden"
  ), K = G.filter(
    (i) => i.origin === "builtin_local_perspective"
  ), E = (i) => {
    i.preventDefault();
    const ae = W.trim(), oe = j.trim();
    !ae || !oe || (w("idle"), P(ae, oe));
  }, se = async () => {
    if (!N || !_) return;
    let i = !1;
    try {
      i = !!await _(N);
    } catch {
      i = !1;
    }
    i ? w("copied") : (w("failed"), k(!0));
  }, U = (i) => {
    const ae = i.hostLabel ?? (i.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${i.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${i.botId}`,
        children: ae
      }
    );
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": l === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: l === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            c !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(c),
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
                disabled: r,
                onClick: C,
                children: r ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: x,
                children: "×"
              }
            )
          ] })
        ] }),
        f && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${I}`,
            role: I === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": I,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: f }),
              N && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": y,
                    onClick: () => k((i) => !i),
                    children: y ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                y && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: N
                    }
                  ),
                  _ && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: F === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": F,
                      onClick: () => {
                        se();
                      },
                      children: F === "copied" ? "已重新复制 ✓" : F === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: K.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((i) => {
                  const ae = i.botId === p, oe = i.linkState === "linked_ready" && !i.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${i.botId}`,
                      "data-link-state": i.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${oe ? "dot-ok" : i.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: i.displayName }),
                              U(i),
                              ae && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              i.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              i.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: i.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          i.linkState === "linked_ready" && !ae && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${i.botId}`,
                              onClick: () => A(i.botId),
                              children: "设为默认"
                            }
                          ),
                          i.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${i.botId}`,
                              onClick: () => u(i.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${i.botId}`,
                              onClick: () => u(i.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    i.botId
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
                q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: q.map((i) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${i.botId}`,
                    "data-link-state": i.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: i.displayName }),
                            U(i),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: i.signals.hasVideoStudioMcp ? "视频工具已就绪" : i.signals.installedOvsSkills.length > 0 ? `含 ${i.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: i.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${i.botId}`,
                          onClick: () => u(
                            i.botId,
                            "bind",
                            !i.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  i.botId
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
                    onClick: () => R((i) => !i),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        B.length,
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
                    children: B.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : B.map((i) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${i.botId}`,
                        "data-link-state": i.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: i.displayName }),
                                U(i),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: i.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${i.botId}`,
                              onClick: () => u(i.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      i.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: z ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: E,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: W,
                    onChange: (i) => ee(i.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: j,
                    onChange: (i) => Y(i.target.value)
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
                    onClick: () => v(!1),
                    children: "取消"
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-primary btn-compact",
            "data-testid": "propose-new-studio-bot-btn",
            onClick: () => v(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Zt = Object.freeze([]), We = Object.freeze({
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
function Wt(s) {
  return s.hasVideoStudioMcp || s.installedOvsSkills.length > 0 || !!s.soulCapabilityTag || s.linkState === "linked_ready" || s.linkState === "capable_unbound" || s.linkState === "needs_mcp_setup";
}
function Yt(s) {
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
function pe(s, l, d) {
  if (l.length === 0) return "";
  if (d && l.includes(d))
    return d;
  const p = new Set(l), c = s.filter((r) => p.has(r.botId));
  return c.find((r) => r.hasVideoStudioMcp)?.botId ?? c[0]?.botId ?? l[0] ?? "";
}
function Te(s) {
  return s.filter((l) => !l.isRemoteHost && Wt(l)).map((l) => l.botId);
}
function is({
  open: s,
  initialTab: l = "import-group",
  locale: d,
  provisioningMode: p,
  existingGroups: c,
  discoveredBots: r = Zt,
  loadingGroups: f = !1,
  busy: I = !1,
  provisioningResult: N = null,
  statusMessage: b = null,
  statusTone: x = "info",
  errorMessage: C = null,
  autoExpandPrompt: u = !1,
  onClose: A,
  onRefreshGroups: P,
  onImportGroup: _,
  onProvisionTemplate: M,
  onRefreshTemplateStatus: R,
  onCopyGuidedSetup: z
}) {
  const v = n.useMemo(
    () => c.filter((t) => t.groupKind !== "custom_bots"),
    [c]
  ), y = n.useMemo(() => {
    const t = /* @__PURE__ */ new Map();
    for (const a of r)
      a.origin === "orca_real_bot" && !t.has(a.botId) && t.set(a.botId, Yt(a));
    for (const a of c)
      for (const m of a.members)
        t.has(m.botId) || t.set(m.botId, m);
    return Array.from(t.values());
  }, [r, c]), k = v.length > 0, g = v.find((t) => t.isVideoStudioCapable !== !1) ?? v[0] ?? null, [T, F] = n.useState(l), [w, W] = n.useState(
    () => k ? "orca-group" : "custom-bots"
  ), [ee, j] = n.useState(!1), [Y, G] = n.useState("all"), [Q, X] = n.useState(
    () => g?.groupId ?? ""
  ), [q, B] = n.useState(
    () => k && g ? g.members.map((t) => t.botId) : Te(y)
  ), [K, E] = n.useState(() => {
    const t = k && g ? g.members.map((m) => m.botId) : Te(y), a = k && g ? g.members : y;
    return pe(a, t, "");
  }), [se, U] = n.useState(!1), [i, ae] = n.useState(""), [oe, he] = n.useState("ai-ad-4bot-crew"), V = n.useMemo(
    () => Me.find(
      (t) => t.templateId === oe
    ) ?? Me[0],
    [oe]
  ), [J, te] = n.useState(
    V.defaultGroupName
  ), [ne, ve] = n.useState(""), [le, de] = n.useState(
    () => V.members.map((t) => t.roleKey)
  ), [re, ce] = n.useState(
    () => Object.fromEntries(
      V.members.map((t) => [t.roleKey, t.defaultName])
    )
  ), [H, me] = n.useState(
    () => V.members.find((t) => t.isDefaultLead)?.roleKey ?? V.members[0].roleKey
  ), [ue, fe] = n.useState(!1), [h, O] = n.useState(u), [Z, ie] = n.useState(u);
  u && !Z ? (ie(!0), O(!0)) : !u && Z && ie(!1);
  const [be, xe] = n.useState(
    "idle"
  );
  n.useEffect(() => {
    s && (F(l), j(!1));
  }, [s, l]);
  const Re = n.useMemo(() => {
    const t = v.map((m) => `${m.groupId}:${m.members.map((D) => D.botId).join(",")}`).join("|"), a = y.map((m) => m.botId).join(",");
    return `${t}::${a}`;
  }, [v, y]);
  n.useEffect(() => {
    if (!ee) {
      const t = v.length > 0 ? "orca-group" : "custom-bots";
      if (W(t), t === "orca-group") {
        const a = v.find((m) => m.groupId === Q) ?? v.find((m) => m.isVideoStudioCapable !== !1) ?? v[0];
        if (a) {
          X(a.groupId);
          const m = a.members.map((D) => D.botId);
          B(m), E(
            (D) => pe(a.members, m, D)
          );
        }
      } else {
        const a = Te(y);
        B(a), E(
          (m) => pe(y, a, m)
        );
      }
    }
  }, [Re, ee]);
  const Fe = (t) => {
    const a = Me.find(
      (m) => m.templateId === t
    );
    a && (he(a.templateId), te(a.defaultGroupName), de(a.members.map((m) => m.roleKey)), ce(
      Object.fromEntries(a.members.map((m) => [m.roleKey, m.defaultName]))
    ), me(
      a.members.find((m) => m.isDefaultLead)?.roleKey ?? a.members[0].roleKey
    ), xe("idle"));
  }, Le = (t) => {
    de((a) => {
      if (a.includes(t)) {
        if (a.length <= 1) return a;
        const m = a.filter((D) => D !== t);
        return H === t && m[0] && me(m[0]), m;
      }
      return [...a, t];
    });
  };
  if (!s) return null;
  const Ce = v.filter(
    (t) => t.isVideoStudioCapable !== !1
  ), ge = v.filter(
    (t) => t.isVideoStudioCapable === !1
  ), je = i.trim().toLowerCase(), Ie = je ? ge.map((t) => ({
    ...t,
    members: t.members.filter(
      (a) => a.displayName.toLowerCase().includes(je) || a.specialtySummary.toLowerCase().includes(je)
    )
  })).filter(
    (t) => t.name.toLowerCase().includes(je) || t.members.length > 0
  ) : ge, Ne = Ce.length > 0 ? se ? [...Ce, ...Ie] : Ce : se ? Ie : [], o = Ne.find((t) => t.groupId === Q) ?? Ne[0] ?? null, S = (t) => {
    if (j(!0), W(t), t === "custom-bots") {
      const a = Te(y);
      B(a), E(pe(y, a, ""));
    } else if (o) {
      const a = o.members.map((m) => m.botId);
      B(a), E(pe(o.members, a, ""));
    }
  }, $ = (t) => {
    X(t.groupId);
    const a = t.members.map((m) => m.botId);
    B(a), E(pe(t.members, a, ""));
  }, L = w === "orca-group" ? o?.members ?? [] : y, Se = w === "custom-bots" && Y === "local" ? y.filter((t) => !t.isRemoteHost) : L, _e = new Set(q), He = L.filter(
    (t) => _e.has(t.botId)
  ), ye = He.length, Je = L.length, et = L.some((t) => !t.isRemoteHost), tt = L.some((t) => t.isRemoteHost === !0), st = et && tt, at = (t) => {
    B((a) => {
      const m = a.includes(t), D = m ? a.filter((ke) => ke !== t) : [...a, t];
      return m && K === t ? E(pe(L, D, "")) : !m && !K && E(t), D;
    });
  }, ot = (t) => {
    B((a) => a.includes(t) ? a : [...a, t]), E(t);
  }, nt = () => {
    const t = Se.map((a) => a.botId);
    B((a) => {
      const m = Array.from(/* @__PURE__ */ new Set([...a, ...t]));
      return E(
        (D) => pe(L, m, D)
      ), m;
    });
  }, it = () => {
    B([]), E("");
  }, lt = () => {
    const t = L.filter((a) => !a.isRemoteHost).map((a) => a.botId);
    B(t), E(
      (a) => pe(L, t, a)
    );
  }, Ge = () => {
    if (ye === 0) return;
    const t = He.map((m) => m.botId), a = K && t.includes(K) ? K : t[0] ?? null;
    if (w === "orca-group" && o) {
      _({
        groupId: o.groupId,
        groupName: o.name,
        memberBotIds: t,
        defaultResponderBotId: a
      });
      return;
    }
    _({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: t,
      defaultResponderBotId: a
    });
  }, dt = () => {
    const t = {};
    for (const m of le) {
      const D = (re[m] ?? "").trim();
      D && (t[m] = D);
    }
    const a = ne.trim();
    xe("idle"), M({
      templateId: V.templateId,
      groupName: J.trim() || V.defaultGroupName,
      selectedRoleKeys: [...le],
      memberNameOverrides: t,
      defaultLeadRoleKey: H,
      ...a ? { worktreeSelector: a } : {}
    });
  }, rt = () => {
    const t = V.members.filter((a) => le.includes(a.roleKey)).map((a) => ({
      roleKey: a.roleKey,
      requestedName: (re[a.roleKey] ?? a.defaultName).trim(),
      isDefaultLead: a.roleKey === H
    }));
    R({
      templateId: V.templateId,
      groupName: J.trim() || V.defaultGroupName,
      memberRequests: t
    });
  }, Ee = N?.botPromptText ?? N?.guidedGroupSetupPayload?.starterPromptZh ?? null, ct = async () => {
    if (!Ee || !z) return;
    let t = !1;
    try {
      t = !!await z(Ee);
    } catch {
      t = !1;
    }
    t ? xe("copied") : (xe("failed"), O(!0));
  }, Oe = N?.memberStatuses ?? [], mt = Oe.filter(
    (t) => t.state === "ready_linked" || t.state === "created_missing_mcp"
  ).length, pt = Oe.length, ut = v.length === 0 && y.length === 0, Ve = I ? "正在接入本工程…" : w === "orca-group" && o ? `导入「${o.name}」（${ye} 位成员）` : `接入已选 ${ye} 位 Bot`, Ke = (t) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: t }),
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
                onClick: nt,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: it,
                children: "清空"
              }
            ),
            st && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: lt,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            ye,
            " / ",
            Je,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Se.map((a) => {
          const m = _e.has(a.botId), D = m && a.botId === K, ke = a.hostLabel ?? (a.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${m ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${a.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${a.botId}`,
                      "aria-label": `选择 ${a.displayName}`,
                      checked: m,
                      onChange: () => at(a.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${a.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: a.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${a.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${a.botId}`,
                          children: ke
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${a.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: a.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: a.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${D ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${a.botId}`,
                    "aria-pressed": D,
                    onClick: () => ot(a.botId),
                    children: D ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            a.botId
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
      "data-provisioning-mode": p,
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
              "aria-selected": T === "import-group",
              className: `ovs-wizard-tab-btn ${T === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": T === "create-template",
              className: `ovs-wizard-tab-btn ${T === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => F("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        b && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${x}`,
            role: x === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": x,
            children: b
          }
        ),
        C && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: C
          }
        ),
        T === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${w === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": w === "orca-group",
                          onClick: () => S("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${w === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": w === "custom-bots",
                          onClick: () => S("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  w === "orca-group" && ge.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    se && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: i,
                        onChange: (t) => ae(t.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": se,
                        onClick: () => U((t) => !t),
                        children: se ? "收起其他项目群组" : `展开其他项目群组 (${ge.length})`
                      }
                    )
                  ] }),
                  w === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${Y === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": Y === "local",
                            onClick: () => G("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${Y === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": Y === "all",
                            onClick: () => G("all"),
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
                      disabled: f,
                      onClick: P,
                      children: f ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              ut ? /* @__PURE__ */ e.jsxs(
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
              ) : w === "orca-group" ? Ne.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => S("custom-bots"),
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
                    children: Ne.map((t) => {
                      const a = o?.groupId === t.groupId, m = t.hostLabel ?? (t.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${a ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${t.groupId}`,
                          "aria-pressed": a,
                          onClick: () => $(t),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: t.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${t.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${t.groupId}`,
                                    children: m
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  t.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: t.members.map((D) => D.displayName).join(" · ") })
                          ]
                        },
                        t.groupId
                      );
                    })
                  }
                ),
                o && Ke(`成员勾选：${o.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: I || !o || ye === 0,
                    onClick: Ge,
                    children: Ve
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Ke("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: I || ye === 0,
                    onClick: Ge,
                    children: Ve
                  }
                ) })
              ] })
            ]
          }
        ),
        T === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Me.map((t) => {
                    const a = t.templateId === V.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${a ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${t.templateId}`,
                        "aria-pressed": a,
                        onClick: () => Fe(t.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: t.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              t.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: t.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: t.members.map((m) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: m.isDefaultLead ? `★ ${m.defaultName}` : m.defaultName }, m.roleKey)) })
                        ]
                      },
                      t.templateId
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
                  "aria-expanded": ue,
                  onClick: () => fe((t) => !t),
                  children: ue ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ue && /* @__PURE__ */ e.jsxs(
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
                            value: J,
                            onChange: (t) => te(t.target.value),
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
                            value: ne,
                            onChange: (t) => ve(t.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.members.map((t) => {
                      const a = le.includes(t.roleKey), m = t.roleKey === H;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${a ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${t.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${t.roleKey}`,
                                checked: a,
                                onChange: () => Le(t.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${t.roleKey}`,
                                    disabled: !a,
                                    value: re[t.roleKey] ?? t.defaultName,
                                    onChange: (D) => ce((ke) => ({
                                      ...ke,
                                      [t.roleKey]: D.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !a,
                                    className: `ovs-crown-btn ${m ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${t.roleKey}`,
                                    onClick: () => me(t.roleKey),
                                    children: m ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: t.purposeOneLine })
                            ] })
                          ] })
                        },
                        t.roleKey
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
                    disabled: I || le.length === 0,
                    onClick: dt,
                    children: I ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: I,
                    onClick: rt,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              Oe.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            mt,
                            " / ",
                            pt
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: Oe.map((t) => {
                      const a = We[t.state] ?? We.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${t.roleKey}`,
                          "data-approval-state": t.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: t.isDefaultLead ? `★ ${t.displayName}` : t.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${a.cls}`, children: a.label })
                          ]
                        },
                        t.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Ee && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": h,
                    onClick: () => O((t) => !t),
                    children: h ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                h && /* @__PURE__ */ e.jsxs(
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
                          children: Ee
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
                            ct();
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
function qt(s) {
  return Et[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function ls({
  open: s,
  locale: l,
  pendingPatches: d,
  pendingNeedsMeCards: p,
  activeExecutionPlan: c,
  conflictSessions: r,
  autoApprovePolicy: f,
  conflictAuditLog: I,
  rolledBackAuditIds: N,
  activeComparePatchId: b,
  activeCompareCandidateId: x,
  onClose: C,
  onAcceptPatch: u,
  onRejectPatch: A,
  onToggleComparePatch: P,
  onSelectNeedsMeOption: _,
  onFreeformNeedsMeReply: M,
  onToggleSplitCompareCandidate: R,
  onToggleAutoApprovePolicy: z,
  onRollbackConflictAudit: v
}) {
  if (!s) return null;
  const y = new Set(N), k = [...I].reverse().find((g) => !y.has(g.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": l === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: l === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: C,
              children: "×"
            }
          )
        ] }),
        p.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: p.map((g) => {
              const T = g.conflictId ? r.find((F) => F.conflictId === g.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Rt,
                {
                  locale: l,
                  card: g,
                  activePlan: c,
                  conflictSession: T,
                  autoApprovePolicy: f,
                  conflictAuditLog: I,
                  rolledBackAuditIds: N,
                  activeCompareCandidateId: x,
                  onSelectOption: _,
                  onFreeformReply: M,
                  onToggleSplitComparePatch: R,
                  onToggleAutoApprovePolicy: z,
                  onRollbackConflictAudit: v
                },
                g.decisionId
              );
            })
          }
        ),
        k && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                k.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => v(k.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        d.length === 0 && p.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: d.map((g) => {
          const T = qt(g.authorBotId), F = b === g.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${g.patchId}`,
              style: { borderLeftColor: T.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${T.colorHex}26`,
                        color: T.colorHex,
                        borderColor: `${T.colorHex}66`
                      },
                      children: T.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: g.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${g.patchId}`,
                      onClick: () => u(g.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                      onClick: () => P(g.patchId),
                      children: F ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => A(g.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            g.patchId
          );
        }) })
      ]
    }
  );
}
export {
  as as E,
  ts as G,
  os as M,
  es as O,
  ls as P,
  ss as S,
  is as T,
  ns as a,
  At as f
};
