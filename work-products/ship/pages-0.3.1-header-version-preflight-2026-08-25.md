# UXUV-Pages 0.3.1 发布前门禁

## 判定

`GO / LOCAL RELEASE CANDIDATE VERIFIED / REMOTE PENDING`

当前候选可提交到 `main` 并触发既有 GitHub Pages 工作流。本报告不把本地门禁解释为远端工作流或生产发布成功。

## 候选范围

- Pages 版本：0.3.1
- API Contract：2
- Worker 兼容范围：`>=2.0.0 <3.0.0`
- 用户可见变更：宽屏版本提示与顶部标题栏并排；移除前置圆点；缩小版本胶囊。
- 发布卫生：本地 execution baseline 快照被 Git 精确忽略；审批快照和 debug 证据仍可保留。
- 未修改 Worker、D1、认证协议、依赖或 GitHub Pages 工作流。

## 验证证据

- 版本同步合同：旧元数据 2 项 RED，0.3.1 元数据 9/9 GREEN。
- Node：166/166 + Section 21 10/10。
- 目标 Playwright：4/4，覆盖 320/768/1024 响应式边界和 1440/1600/1920 深浅主题几何。
- ESLint、TypeScript、静态构建与 `git diff --check` 通过。
- Next 静态构建生成 9 个页面并转译 23 个客户端资源到 Chrome 83 语法边界。
- `release/current` 首次构建为 Updated，二次构建为 Verified；manifest 为 7 routes、72 assets。
- 生成 CSS/JS 不包含 `:has()`。
- `npm audit --audit-level=high`：0 vulnerabilities。
- npm registry：358 个包签名已验证，83 个包证明已验证。

## 上线与回滚

- 上线：提交当前 0.3.1 候选并推送 `main`；既有 `Publish GitHub Pages` 工作流在 Node 24 上重新安装、构建、测试、Lint、类型检查并发布 `release/current` 到 `gh-pages/app/`。
- 生产验收：远端工作流成功后，重新读取公开 manifest，确认 Pages 0.3.1 / API 2 / 7 routes / 72 assets，并验证公开入口 HTTP 200 与新静态资源。
- 回滚：若生产验收失败，保留当前失败证据；在取得精确回滚授权后反向提交本次 0.3.1 发布提交并推送 `main`，由同一工作流恢复此前 Pages 0.3.0。

## 未验证

- GitHub Actions Node 24 运行尚未触发。
- `gh-pages` 与公开 Pages 仍为 0.3.0；生产 0.3.1 尚未验证。
