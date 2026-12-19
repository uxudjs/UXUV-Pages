# UXUV-Pages

UXUVideo 的静态前端。保留此仓库供维护和本地验证，推送到 `main` 不会自动覆盖已发布的站点。GitHub Pages 根目录提供访问说明，`gh-pages` 分支的 `app/` 保存配套 Worker 所用的静态资源。网页从同源 Worker 获取 API，不能在静态文件中配置服务端密钥。

## 本地验证

使用 Node.js 24 和仓库中的 npm 锁文件。按以下顺序构建，测试会检查本次导出的资源和发布清单。

```sh
npm ci
npm run build
npm run release:build
npm test
npm run lint
npx tsc --noEmit
```

`npm run dev` 启动前端开发服务器。静态导出位于 `out/`，待发布的副本和清单位于 `release/current/`。不要提交这两个目录。

## 版本与发布

发布版本以 `package.json` 为准，变更时同步更新锁文件、`next.config.ts` 的构建标识和版本测试。恢复服务前先核对清单中的 API 版本和 Worker 兼容范围，记录当前 `gh-pages` 与对应 Worker 的提交。

只有在明确恢复发布时，才从 Actions 手动运行 **Publish GitHub Pages**，选择 `main` 并勾选 `confirm_publish`。发布将替换 `gh-pages` 的静态内容，无法自动恢复 Worker。需要回退时，按配套 Worker 的回滚记录恢复已验证的前端和后端版本组合。
