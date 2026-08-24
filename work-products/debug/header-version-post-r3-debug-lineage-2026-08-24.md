# 顶部版本提示 r3 后续调试谱系收据

## 状态

- 候选：`header-version-alignment-post-r3-debug-2026-08-24`
- 状态：completed
- 触发：2026-08-24，用户在代码审查报告两项 Important 后显式调用 `@debug`
- 边界：只覆盖版本提示的超宽屏几何与 Chrome 83 CSS 兼容修复；不改写 r3 计划、批准快照或历史 terminal 收据

## 可归因 RED

- r3 完成后的实现只在 `1440px` 检查宽屏几何；在 `1600px` 实测版本提示与标题栏间距为 `104px`，超过规格上限 `24px`。
- 当时的定向契约测试为 `3/4`，缺少显式内容导航路由标记。
- r3 产品字节使用 `.application-shell:has(.content-nav)`；项目目标为 Chrome/WebView 83，而 Chrome 官方资料记录 `:has()` 在 Chromium 105 才发布，因此目标浏览器会丢弃该对齐规则。
- 官方来源：https://developer.chrome.com/blog/has-m105

## 最小修复

- `components/AppUpdateControl.tsx` 使用既有 `usePathname` 能力生成 `data-content-navigation`，不增加依赖、状态机或网络行为。
- `app/globals.css` 仅在内容导航路由和 `>= 1440px` 时应用纵向对齐，并为固定宽度版本提示预留 `68px + 12px` 车道。
- `work-products/tests/app-update-control-contract.test.mjs` 禁止重新引入 `:has()`，并要求显式路由标记和预留车道。
- `work-products/tests/app-update-control.e2e.spec.ts` 覆盖 `1440px`、`1600px`、`1920px` 的深浅主题几何，以及无内容导航路由回退。

## GREEN 与当前复验

- 原调试增量：定向契约 `4/4`、目标 E2E `4/4`、全量 Node `174/174`，Lint、TypeScript、静态构建和 `git diff --check` 通过。
- 当前候选：目标 E2E `4/4` 证据仍对应相同产品字节；全量 Node 已扩展为 `175/175` 并通过，完整 ESLint、TypeScript 和静态构建通过。
- 源码和构建 CSS 中不再包含 `:has()`；版本提示更新状态、弹窗、缓存和复制 Worker 行为未改变。

## 与 r3 的关系

- r3 terminal 正确描述其完成时点：只写入一行测试缓存隔离，产品输入未漂移。
- 本收据描述的是 r3 完成之后、由用户另行显式调用 `@debug` 的后续增量；它不声称这些字节属于 r3。
- 因此当前四个产品/测试差异具有独立调试谱系，不再属于“无授权候选漂移”。

## 未解除的发布边界

- `release/current` 仍是后续调试之前冻结的旧工件，本调试未覆盖或重建它。
- Section 22 当前候选回滚证据仍绑定旧 Pages 字节，本调试未覆盖或重生成它。
- commit、push、Pages 发布、Cloudflare 部署和生产验证均未授权、未执行。
