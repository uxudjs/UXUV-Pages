# UXUV-Pages 顶部版本提示对齐恢复计划

## 计划元数据

- 计划候选：header-version-alignment-recovery-plan-2026-08-24-r3
- 状态：待批准
- 执行策略：serial
- fast 请求：否
- 安全并发上限：1
- 串行原因：本次只有一个测试夹具恢复任务；它先修正缓存隔离，再依次执行聚焦 E2E 与完整本地门禁，任何并行都会争用端口 4173/4174 和同一组 Next/Playwright 生成输出。
- 批准边界：批准本计划只冻结计划字节和任务边界，不自动调用 @uxu-code:build，不授权实施、提交、推送、发布、部署、网络外写或 Worker/D1 变更。

## 规划依据

- 用户原始目标保持不变：宽屏版本提示与顶部标题栏并排，移除版本数字前的蓝色圆点，并让提示更靠右、略微缩小。
- work-products/SPEC.md 已给出可验证口径：1440px 宽屏时位于标题栏右侧、中心纵坐标误差不超过 2px、提示高度 36px、字号 .6875rem；窄屏优先避免重叠和水平滚动。
- 第二版候选 header-version-alignment-plan-2026-08-24-r2 已获批准并留下以下不可变事实：
  - HVA-T01 / hva-t01-20260824-01：旧圆点产生可归因 RED；目标 E2E 文件 Lint 通过。
  - HVA-T02 / hva-t02-20260824-01：产品实现已写入 components/AppUpdateControl.tsx 与 app/globals.css；定向契约测试 4/4、组件 Lint 通过。
  - HVA-T03 / hva-t03-20260824-01：定向契约测试 4/4，目标 E2E 3/4；随后按首次失败即停止规则中止，其余门禁未运行。
- 当前根因证据充分，不需要修改规格：
  - AppUpdateControl 在挂载时先读取 sessionStorage 键 uxuv-app-update:v1:update-viewer；命中缓存时不会请求新的 /api/app-update。
  - 目标 E2E 在多次路由与窄屏导航后调用 worker.setStatus("up-to-date")，但未删除此前缓存的 update-available。
  - 因此失败发生在 data-update-status 断言，宽屏几何断言尚未执行；该收据没有证明产品布局失败。
- 当前工作区只包含本主题的产品、测试与 UXUCode 工件改动；不得 reset、checkout、覆盖或清理这些未提交字节。
- 以上用户要求、规格口径、当前源码调用路径和保存的失败收据已完整定义目标、范围、约束、回滚及验收，因此无需新规格。

## 目标

1. 只在目标 E2E 夹具中删除 update-viewer 对应的单个更新缓存键，使 up-to-date 几何阶段真实读取新夹具响应。
2. 保持现有产品组件、样式、缓存实现、状态机和文案不变。
3. 证明深色/浅色 1440px 几何、320/768/1024px 安全边界、全局更新交互及完整本地门禁均通过。
4. 保留所有旧候选、批准快照和失败 attempt，不编辑、不重跑、不复用。

## 非目标

- 不修改 components/AppUpdateControl.tsx 或 app/globals.css。
- 不改变生产 sessionStorage 缓存策略、键格式、更新 API、版本号、下载或复制协议。
- 不改动 Worker、D1、认证、发布配置、依赖或锁文件。
- 不修复与本主题无关的测试、Lint 或构建问题。
- 不 commit、push、发布、部署或声称生产已验证。

## 依赖图

header-version-alignment-plan-2026-08-24-r2 的保留收据
  -> HVA-R01：隔离测试缓存并完成全部本地门禁
  -> LOCAL IMPLEMENTATION VERIFIED 或 BLOCKED

## 读写与生成边界

### 只读且受保护的候选输入

- AGENTS.md
- app/globals.css
- components/AppUpdateControl.tsx
- next.config.ts
- package.json
- package-lock.json
- playwright.config.ts
- tsconfig.json
- work-products/tests/app-update-control-contract.test.mjs

### 唯一允许的测试写入

- work-products/tests/app-update-control.e2e.spec.ts

### 标准生成输出

- .next/
- out/
- next-env.d.ts
- tsconfig.tsbuildinfo
- work-products/tests/artifacts/playwright/
- work-products/tests/work/

### UXUCode 执行工件

- work-products/debug/execution-baselines/header-version-alignment/hva-r01-20260824-01/
- work-products/todo.md（仅主代理写状态）

### 明确排除

- work-products/plan.md 在批准后只通过候选批准快照保护，不属于执行任务写集。
- work-products/debug/approval-baselines/ 只保存候选批准快照，不属于任务快照集合。
- work-products/todo.md 是唯一可变台账，不进入执行基线的仓库身份或字节集合。
- 当前 attempt 根排除自身递归。
- 既有 hva-t01-20260824-01、hva-t02-20260824-01、hva-t03-20260824-01 及其全部后代保持只读。

### 共享可变资源

- 本地端口 4173 和 4174。
- .next/、out/、TypeScript 增量状态以及 Playwright 输出。
- 同一工作区 Git 索引与未提交候选字节；本计划不写 Git 索引。

## 执行基线协议

- 固定任务 ID：HVA-R01。
- 固定首轮 attempt：hva-r01-20260824-01。
- 不可覆盖根：work-products/debug/execution-baselines/header-version-alignment/hva-r01-20260824-01/。
- @uxu-code:build auto 遇到任何失败即停止；同一调用不得创建第二个 attempt、编辑旧 attempt 或扩大写集。
- 第一次测试或生成输出写入前，主代理必须以 create-new/no-replace 语义创建 attempt 根，并在 manifest 中记录：
  - attempt ID、owner main-agent、snapshot 根和 no_replace: true；
  - 排序后的规范仓库相对路径；
  - 每个顶层路径的 present-file、present-directory 或 missing 状态；
  - 每个目录完整排序后代集合，以及所有现有文件的原始字节副本。
- 受保护集合包括全部只读候选输入、唯一测试写入和全部标准生成输出。
- 预写复验必须重新解析路径、拒绝符号链接/重解析点/别名，并逐字节比较文件及目录后代集合。
- 只有预写复验通过后，主代理才能原子地把 HVA-R01 写为 in_progress；漂移时保持 pending 并记录 BLOCKED。
- missing 目标只能排他创建；现有目标不得无基线覆盖。

## 任务

### HVA-R01：隔离更新状态缓存并完成全部本地门禁

**目标**

消除目标 E2E 内部的状态污染，使现有宽屏几何断言真实执行，并在不再修改产品代码的前提下完成本地验证。

**验收标准**

- 在 worker.setStatus("up-to-date") 之后、首次 1440px 页面重新加载之前，只删除当前测试账户对应的 sessionStorage 键 uxuv-app-update:v1:update-viewer，或采用语义等价且同样窄范围的测试隔离。
- 不调用 sessionStorage.clear，不清除 cookie、localStorage 或其他账户键，不修改产品缓存实现。
- 目标 E2E 四项全部通过；up-to-date 状态断言后继续实际执行深色和浅色几何断言。
- 1440px 下：
  - 版本提示只有一个文本 span，没有 aria-hidden 圆点；
  - 与 .content-nav-glass 的水平间距为 12px 至 24px；
  - 中心纵坐标差不超过 2px；
  - 右侧安全边距为 14px 至 18px；
  - 高度为 35.5px 至 36.5px。
- 320px、768px、1024px 下无标题栏重叠、裁切或水平滚动。
- 定向契约、目标文件 Lint、组件 Lint、TypeScript、npm test、静态构建及 git diff --check 全部成功。
- 最终产品差异仍只包含 components/AppUpdateControl.tsx 与 app/globals.css；本恢复任务新增的业务差异只允许目标 E2E 测试。
- 无版本、依赖、Worker、D1、远端或部署状态变化。

**依赖**

- r2 的 HVA-T01 RED 收据存在且旧 attempt 完整。
- r2 的 HVA-T02 定向 GREEN 收据存在；当前两个产品文件保留其实现字节。
- r2 的 HVA-T03 失败收据存在且旧 attempt 完整。
- 当前 r3 计划获得有效批准收据并与候选快照逐字节一致。

**读取范围**

- 本计划“只读且受保护的候选输入”全部路径。
- work-products/SPEC.md。
- r2 的批准快照、todo 历史和三个旧 attempt manifest；只读，不纳入新 attempt 快照。
- Git 工作区状态与候选差异。

**写入范围**

- work-products/tests/app-update-control.e2e.spec.ts。
- 本计划列出的六项标准生成输出。
- work-products/debug/execution-baselines/header-version-alignment/hva-r01-20260824-01/。
- work-products/todo.md，仅由主代理写状态、证据和最终收据。

**受保护集合**

- AGENTS.md
- .next/
- app/globals.css
- components/AppUpdateControl.tsx
- next-env.d.ts
- next.config.ts
- out/
- package-lock.json
- package.json
- playwright.config.ts
- tsconfig.json
- tsconfig.tsbuildinfo
- work-products/tests/app-update-control-contract.test.mjs
- work-products/tests/app-update-control.e2e.spec.ts
- work-products/tests/artifacts/playwright/
- work-products/tests/work/

**验证顺序**

1. npm run lint -- work-products/tests/app-update-control.e2e.spec.ts
2. npm run test:e2e -- work-products/tests/app-update-control.e2e.spec.ts
3. node --test work-products/tests/app-update-control-contract.test.mjs
4. npm run lint -- components/AppUpdateControl.tsx work-products/tests/app-update-control.e2e.spec.ts
5. npx tsc --noEmit
6. npm test
7. npm run build
8. git diff --check
9. git status --short
10. git diff --name-only

- 以上命令严格串行。
- 目标 E2E 预期 4/4；后续命令预期全部返回 0。
- 状态与名称清单是只读范围审计，不得据此自动 stage、commit 或清理。

**失败保留与回滚**

- 任一命令失败时立即停止，保留输出、Playwright trace 和新 attempt；不得在同一 auto 调用重跑或放宽断言。
- 如果缓存隔离后出现真实几何失败，记录测量值并 BLOCKED；不得在本恢复任务中修改产品文件。
- 如果发生端口、Next、Playwright 或本地工具链故障，记录环境证据并停止，不把部分通过升级为完成。
- 回滚只允许反向撤销目标 E2E 的单一缓存隔离改动；标准生成输出可从本 attempt 原始字节快照恢复，但不得使用 git reset、checkout 或宽范围删除。
- 任何回滚执行均需单独授权；本计划仅记录方法。

**波次与开始条件**

- Wave 1，唯一任务。
- 计划批准、快照流比较通过、新 attempt 根不存在、旧 attempt 完整、端口 4173/4174 空闲后 Ready。
- 并发上限 1；编辑、测试和构建不得并行。

**主代理集成责任**

- 在测试写入前完成 attempt 基线与预写复验。
- 审查测试改动只清除单一账户缓存键。
- 按固定顺序执行全部门禁并原子更新 todo。
- 核对产品差异未扩大，旧收据与快照未被编辑。
- 只报告本地证据层级；不声称 commit、push、发布、部署或生产验证。

## Wave 1

- Ready：HVA-R01，仅在计划批准和预写复验通过后。
- Frozen：无其他任务。
- 并发上限：1。
- 共享资源屏障：端口 4173/4174、Next 输出和 Playwright 输出均由 HVA-R01 独占。
- 解锁条件：无后续波次；全部门禁通过即得到 LOCAL IMPLEMENTATION VERIFIED，否则 BLOCKED。

## 检查点

- 开始前：当前计划与 r3 批准快照逐字节一致；新 attempt 根不存在；旧 attempt 与历史收据只读。
- 测试编辑后：差异只删除单一 sessionStorage 键对应的污染，不触碰产品源码。
- 目标 E2E 后：确认四项全部通过，宽屏深浅主题几何断言确实运行。
- 完整门禁后：确认全部命令、范围审计和 todo 状态一致。
- 完成后：不自动 commit、push、发布或部署。

## 计划批准与不可变性

- 本候选的原始字节快照路径：work-products/debug/approval-baselines/header-version-alignment-recovery-plan-2026-08-24-r3/plan.md。
- 呈现时批准状态为 pending；批准收据仅写入 work-products/todo.md。
- 用户清晰批准后，主代理必须流式逐字节比较当前 work-products/plan.md 与候选快照；一致才可记录 approved。
- 批准后的 r3 计划字节不再修改；执行进度只写 todo。
- r2 计划由其批准快照永久保留；三个旧 attempt 不编辑、不重跑、不复用。
- 普通计划批准不自动调用 @uxu-code:build，也不授权外部动作。

## 未解决问题

- 无阻塞规划问题。
- 若缓存隔离后宽屏几何真实失败，必须保留测量收据并生成新的产品修复计划；不得在 HVA-R01 中扩大范围。
