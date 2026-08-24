# UXUV-Pages 顶部版本提示对齐实施计划

## 计划元数据

- 计划候选：`header-version-alignment-plan-2026-08-24-r2`
- 状态：待批准
- 执行策略：`serial`
- `fast` 请求：否
- 安全并发上限：`1`
- 串行原因：三个任务构成同一条 RED → GREEN → 全量验证链，后续任务读取或验证前序任务写入的同一组件、样式与测试；并行没有独立写边界，也会破坏回归归因。
- 批准边界：批准本计划只冻结本计划字节与执行顺序，不授权实施、提交、推送、发布、部署、网络外写或 Worker/D1 变更。

## 规划依据

- 用户明确要求：宽屏版本提示与顶部标题栏并排，移除版本数字前的蓝色圆点，并让版本提示更靠右、略微缩小。
- `work-products/SPEC.md` 已把目标量化为：`>= 1440px` 时位于标题栏右侧且中心纵坐标差不超过 `2px`，胶囊高度 `36px`、字号 `.6875rem`；更窄视口优先保证不重叠。
- 规格当前仍标记为待批准；本次用户显式调用 `@plan` 只授权规划。即使不把该调用解释为规格批准，用户原始要求、当前代码证据和规格中的验收口径也已足以形成可验证计划。
- 当前实现证据：
  - `components/AppUpdateControl.tsx` 的首个空 `span` 只承载状态圆点。
  - `app/globals.css` 将版本入口固定在右上安全区，最小高度 `44px`；`.content-nav` 为顶部控件预留一行，造成截图中的上下错位。
  - `work-products/tests/app-update-control-contract.test.mjs` 固化了旧位置与 `44px` 高度。
  - `work-products/tests/app-update-control.e2e.spec.ts` 已覆盖全局唯一入口、路由无重叠、四种视口和弹窗交互，可在原测试内扩展几何验收。
- 被替换的 `work-products/plan.md` 是 2026-08-15 的“播放器直连回退发布计划”；当前源码、测试和提交记录已包含该行为，且仓库没有活动 `todo.md` 或批准快照。本次新计划替换该已完成历史计划，不创建第二套活动计划。
- 第一版顶部版本提示计划已获批准，但 `@build auto` 在零执行者预检中发现任务未声明执行基线根；没有 attempt、测试写入或产品写入。第二版保持需求、任务 ID、依赖和验收不变，只补齐精确执行基线、受保护写集与生成输出边界，因此必须作为新候选重新批准。

## 目标与非目标

### 目标

1. 宽屏首页中，版本提示位于 `.content-nav-glass` 外侧右方并与其垂直居中。
2. 删除前置装饰圆点及其专用样式，把版本胶囊缩至规格尺寸。
3. 保留五种更新状态、三种语言、更新弹窗、复制/刷新、焦点恢复和所有非内容导航页面的安全位置。
4. 以可归因 RED/GREEN、浏览器几何断言和完整本地门禁证明变更。

### 非目标

- 不重排标题栏内部品牌、主题、账户或退出控件。
- 不把版本入口复制或迁入每个页面导航组件。
- 不改变 Worker/API、版本号、更新状态机、文案、缓存、下载/复制协议或部署配置。
- 不顺带清理相邻 CSS、测试或历史产物。

## 依赖图

```text
HVA-T01 契约与浏览器 RED
    ↓ 旧实现按新验收失败，失败可归因
HVA-T02 最小标记与样式修复
    ↓ 定向 Node + Playwright GREEN
HVA-T03 完整门禁与视觉复核
    ↓ 所有验收满足，形成可审查本地结果
完成
```

## 读写边界与生成输出

### 只读规划输入

- `AGENTS.md`
- `work-products/SPEC.md`
- `components/PasswordGate.tsx`
- `components/ContentNavigation.tsx`
- `components/AppUpdateControl.tsx`
- `app/globals.css`
- `work-products/tests/app-update-control-contract.test.mjs`
- `work-products/tests/app-update-control.e2e.spec.ts`
- `playwright.config.ts`
- `package.json`

### 允许的产品写入

- `components/AppUpdateControl.tsx`
- `app/globals.css`

### 允许的测试写入

- `work-products/tests/app-update-control-contract.test.mjs`
- `work-products/tests/app-update-control.e2e.spec.ts`

测试从最终位置读取仓库文件时继续使用仓库相对解析，例如 `../../components/AppUpdateControl.tsx` 和 `../../app/globals.css`；禁止机器绝对路径。

### 标准生成输出

- `.next/`
- `out/`
- `next-env.d.ts`
- `tsconfig.tsbuildinfo`
- `work-products/tests/artifacts/playwright/`
- `work-products/tests/work/`

这些目录只允许由计划内验证命令写入；失败证据保留，不自动删除。`release/`、版本文件、Worker 仓库和任何远端资源均不在写入范围。

### 共享可变资源

- 本地 Playwright 端口 `4173` 与离线代理端口 `4174`。
- Next.js 构建输出 `.next/`、`out/` 与 TypeScript 增量状态。
- Playwright 默认输出目录。

所有任务串行使用这些资源；不得同时启动第二套构建、静态服务器或 Playwright 运行。

## 执行基线协议

每个任务只允许以下固定首轮 attempt；`@build auto` 遇到失败即停止，不在同一调用中创建重试 attempt：

| 任务 | Attempt ID | 不可覆盖执行基线根 |
|---|---|---|
| HVA-T01 | `hva-t01-20260824-01` | `work-products/debug/execution-baselines/header-version-alignment/hva-t01-20260824-01/` |
| HVA-T02 | `hva-t02-20260824-01` | `work-products/debug/execution-baselines/header-version-alignment/hva-t02-20260824-01/` |
| HVA-T03 | `hva-t03-20260824-01` | `work-products/debug/execution-baselines/header-version-alignment/hva-t03-20260824-01/` |

在每个任务第一次写入前，主代理必须完成一个不可分割的准备事务：

1. 确认 attempt 根不存在，使用 create-new/no-replace 语义创建。
2. 将 attempt ID、所有者 `main-agent`、排序后的规范仓库相对路径、每个路径的 `present-file | present-directory | missing` 状态、snapshot 根和 `no_replace: true` 写入 attempt manifest。
3. 对受保护写集中的每个现有文件保存原始字节；对目录保存完整排序后代集合并逐文件保存原始字节；对 missing 路径记录 missing 并要求排他创建。
4. 精确排除当前 attempt 根本身、批准快照和 `work-products/todo.md`，避免基线递归；这些路径分别由 no-replace、计划批准协议和主代理单写者规则保护。
5. 在首个产品、测试或生成输出写入前，再次解析规范路径、拒绝符号链接/重解析点/别名，并逐字节流比较受保护输入及目录后代集合。
6. 只有预写复验通过后，才原子地在 `todo.md` 记录 attempt、owner、路径状态、snapshot 根和 `state: in_progress`。任何漂移均保持任务 `pending`、记录 `BLOCKED`，且执行者为 0。

任务专属受保护写集在各任务的“写入范围”中明确列出；执行基线根也位于对应任务写入范围内。批准后不得从 `todo.md` 扩大这些路径。

## 任务

### HVA-T01：建立新布局的可归因 RED

**目标**

先把当前测试契约改为用户要求的标记、尺寸、宽屏几何和窄屏安全边界，并证明旧实现确实失败；不修改产品源码。

**验收标准**

- `app-update-control-contract.test.mjs` 断言版本入口没有专用空圆点元素/圆点选择器，保留 `data-update-status`，并要求 `36px` 高度与 `.6875rem` 字号。
- `app-update-control.e2e.spec.ts` 在 `1440px` 验证提示位于标题栏右侧、水平间距 `12px` 至 `24px`、中心纵坐标误差不超过 `2px`、右边缘遵守安全区；在 `1024px`、`768px`、`320px` 验证无重叠、裁切或水平滚动。
- 产品代码未改时，定向 Node 测试和至少一项新的宽屏几何断言失败，失败原因只指向旧圆点/尺寸/位置，而非环境、登录夹具或服务启动。

**依赖**

- 无。

**读取范围**

- `work-products/SPEC.md`
- `components/AppUpdateControl.tsx`
- `components/PasswordGate.tsx`
- `components/ContentNavigation.tsx`
- `app/globals.css`
- `playwright.config.ts`
- 两个目标测试文件

**写入范围**

- `work-products/tests/app-update-control-contract.test.mjs`
- `work-products/tests/app-update-control.e2e.spec.ts`
- `work-products/debug/execution-baselines/header-version-alignment/hva-t01-20260824-01/`

受保护写集为两个现有测试文件；执行基线根按协议排除自身递归。

**共享可变资源**

- 本地端口 `4173`、`4174`；`.next/`、`out/`；Playwright 输出。

**聚焦验证**

```powershell
node --test work-products/tests/app-update-control-contract.test.mjs
npm run lint -- work-products/tests/app-update-control.e2e.spec.ts
```

- 预期：Node 新断言 RED，E2E 文件 Lint GREEN；本任务不启动 Next.js/Playwright，不得与其他任务并行。

**失败保留与回滚**

- 将失败断言摘要写入 `todo.md` 的完成收据；不通过修改期望值迎合旧实现。
- 若失败来自夹具或命令边界，停止并修正测试归因；不得进入 HVA-T02。
- 回滚仅撤销本任务对两个测试文件的改动；不得 reset、checkout 或覆盖 `SPEC.md`。

**波次与开始条件**

- Wave 1；计划获得批准后即可开始。

**主代理集成责任**

- 核对测试路径均为仓库相对路径，确认 RED 可归因，并把 HVA-T01 状态与证据位置原子写入 `todo.md`。

### HVA-T02：实施最小标记与响应式样式修复

**目标**

删除装饰圆点，并用最小的、页面范围受控的响应式样式实现宽屏对齐和紧凑尺寸，同时保留无内容导航页面的原有安全位置。

**验收标准**

- `AppUpdateControl` 不再渲染专用圆点空元素，但仍保留原生按钮、文本、`data-update-status`、无障碍名称、点击与弹窗逻辑。
- `.app-update-trigger` 的视觉高度为 `36px`、字号为 `.6875rem`，圆点专用默认/更新/失败样式全部删除；材质、圆角、焦点和现有更新状态背景保持。
- `>= 1440px` 且页面存在内容标题栏时满足并排几何契约；较窄视口和没有 `.content-nav` 的路由继续安全定位，不复制组件、不新增状态或依赖。

**依赖**

- HVA-T01 完成并具有可归因 RED。

**读取范围**

- HVA-T01 写入的两个测试文件
- `work-products/SPEC.md`
- `components/PasswordGate.tsx`
- `components/ContentNavigation.tsx`
- `components/AppUpdateControl.tsx`
- `app/globals.css`

**写入范围**

- `components/AppUpdateControl.tsx`
- `app/globals.css`
- `work-products/debug/execution-baselines/header-version-alignment/hva-t02-20260824-01/`

受保护写集为两个现有产品文件；执行基线根按协议排除自身递归。

**共享可变资源**

- 本地端口 `4173`、`4174`；`.next/`、`out/`；Playwright 输出。

**聚焦验证**

```powershell
node --test work-products/tests/app-update-control-contract.test.mjs
npm run lint -- components/AppUpdateControl.tsx
```

- 预期：定向 Node 与组件 Lint GREEN；浏览器几何由 HVA-T03 验证，不得与其他任务并行。

**失败保留与回滚**

- 保留失败命令摘要；失败时只调整本任务允许的两个产品文件，不扩大到导航重构。
- 如必须改变 `< 1440px` 回退、状态文案或入口归属，停止并请求修订规格/计划。
- 回滚使用本任务反向补丁恢复两个产品文件，保留 HVA-T01 的 RED 测试与证据；不得使用破坏性 Git 命令。

**波次与开始条件**

- Wave 2；仅在 HVA-T01 RED 收据存在且测试改动已由主代理审查后解锁。

**主代理集成责任**

- 审查每一处产品改动都能追溯到规格，执行 GREEN 验证，并原子更新 `todo.md`。

### HVA-T03：执行完整本地门禁与视觉复核

**目标**

在不再修改产品或测试的前提下，验证定向行为、全量 Node 契约、类型、Lint、静态构建、四种视口和深浅主题，形成最终本地证据。

**验收标准**

- 定向 Node 和 Playwright 测试再次通过，`npm test`、类型检查、目标文件 Lint、静态构建及 `git diff --check` 全绿。
- `1440px` 深色/浅色页面均确认圆点消失、版本胶囊缩小、标题栏内部布局未变化；`1024px`、`768px`、`320px` 无重叠或水平滚动。
- 工作区候选改动只包含 `SPEC.md`、计划/台账/批准与执行基线、两个目标测试文件和两个目标产品文件；标准生成输出与基线证据单独识别，无版本、发布、Worker 或远端状态变化。

**依赖**

- HVA-T02 定向 GREEN。

**读取范围**

- 当前候选的全部允许写入文件
- `package.json`
- `playwright.config.ts`
- Git 工作区状态与差异

**写入范围**

- `.next/`
- `out/`
- `next-env.d.ts`
- `tsconfig.tsbuildinfo`
- `work-products/tests/artifacts/playwright/`
- `work-products/tests/work/`
- `work-products/debug/execution-baselines/header-version-alignment/hva-t03-20260824-01/`
- `work-products/todo.md`（仅主代理写状态）

受保护写集为 `.next/`、`out/`、`next-env.d.ts`、`tsconfig.tsbuildinfo`、`work-products/tests/artifacts/playwright/` 和 `work-products/tests/work/`；执行基线根按协议排除自身递归，`todo.md` 由主代理单独管理。

HVA-T03 不允许编辑产品源码或测试；若发现缺陷，任务失败并回退到 HVA-T02，而不是在最终门禁中静默修复。

**共享可变资源**

- 本地端口 `4173`、`4174`；所有标准构建与 Playwright 输出。

**聚焦验证**

```powershell
node --test work-products/tests/app-update-control-contract.test.mjs
npm run test:e2e -- work-products/tests/app-update-control.e2e.spec.ts
npm run lint -- components/AppUpdateControl.tsx
npx tsc --noEmit
npm test
npm run build
git diff --check
```

- 预期：全部命令成功；严格串行运行。

**失败保留与回滚**

- 保留失败输出，不删除或覆盖归因证据，不把部分通过升级为完成。
- 产品/测试缺陷将 HVA-T02 重新置为 `pending`；环境或工具链缺陷记录阻塞事实并停止。
- 最终验证本身无产品回滚；标准生成输出可由后续同名命令覆盖，但不主动清理用户文件。

**波次与开始条件**

- Wave 3；仅在 HVA-T02 两项定向验证 GREEN 后解锁。

**主代理集成责任**

- 串行执行全部门禁，检查 Git 范围，记录实际证据层级；不得声称 commit、push、发布、部署或生产验证。

## 波次

### Wave 1

- Ready：HVA-T01
- Frozen：HVA-T02、HVA-T03
- 并发上限：1
- 编辑与聚焦验证并行：否
- 串行集成屏障：必须取得旧实现下可归因 RED。
- 解锁条件：两个目标测试文件已审查，RED 不来自环境或夹具。

### Wave 2

- Ready：HVA-T02（仅在 Wave 1 收据满足后）
- Frozen：HVA-T03
- 并发上限：1
- 编辑与聚焦验证并行：否
- 串行集成屏障：定向 Node 与 Playwright 必须同时 GREEN。
- 解锁条件：产品差异仅限两个允许文件，且不扩大接口/布局范围。

### Wave 3

- Ready：HVA-T03（仅在 Wave 2 收据满足后）
- Frozen：无
- 并发上限：1
- 编辑与聚焦验证并行：否
- 串行集成屏障：全部本地门禁与视觉复核完成。
- 解锁条件：无；通过后本地实现工作完成，后续 commit、push、发布或部署仍需单独授权。

## 检查点

- HVA-T01 后：确认 RED 可归因，未经确认不得改产品代码。
- HVA-T02 后：确认定向 GREEN 与差异范围，未经确认不得进入全量门禁。
- HVA-T03 后：报告本地证据和未执行边界，不自动调用 `@build` 后续命令、commit、push 或部署。

## 计划批准与不可变性

- 本候选的原始字节快照位于 `work-products/debug/approval-baselines/header-version-alignment-plan-2026-08-24-r2/plan.md`。
- 呈现时批准状态为 `pending`，状态与后续批准收据只记录在 `work-products/todo.md`。
- 用户清晰批准后，主代理必须逐字节流比较当前 `work-products/plan.md` 与快照；一致时才可原子写入批准状态与收据。
- 批准后的 `work-products/plan.md` 不再修改；执行进度只写 `work-products/todo.md`。
- 计划批准不会自动开始 HVA-T01，也不授权提交、推送、发布或部署。

## 未解决问题

- 无阻塞规划的问题。
- 若用户希望 `< 1440px` 也强制并排、希望版本提示进入标题栏内部，或不接受 `36px` 高度，必须先修订规格并生成新的计划候选。
