# DawelLab

DawelLab 是个人技术实验室站点，用于发布个人动态、技术想法、行业观察、项目日志与长期技术资产。关注方向包括 **AI Infra**、**Agent Workflow**、**Quant System**、**Engineering Practice**、**LLM 工具链**，以及 **AtlasCore**、**OpsPilot** 等项目资产。

## 技术栈

| 能力 | 选型 |
| --- | --- |
| 框架 | [Astro](https://astro.build/) |
| 交互 | [React](https://react.dev/)（岛屿架构，按需 hydration） |
| 样式 | [Tailwind CSS](https://tailwindcss.com/) v3 |
| 内容 | [MDX](https://mdxjs.com/)（`@astrojs/mdx`） |
| 订阅 | [`@astrojs/rss`](https://docs.astro.build/en/guides/rss/) → `/rss.xml` |
| 站点地图 | [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/#astrojssitemap) → `sitemap-index.xml` |
| 语言 | TypeScript（`astro/tsconfigs/strict`） |
| 部署 | 纯静态 `dist/`，[Cloudflare Pages](https://pages.cloudflare.com/) |

当前阶段**不**包含数据库、登录、CMS 或自建复杂后端；搜索为构建时生成 JSON + 浏览器端过滤。**不接入真实 LLM API**；AI 协作流程见 `docs/ai-publishing-workflow.md`。

## AI-assisted publishing（简介）

长期目标：由 ChatGPT 产出选题/大纲/初稿，由 Cursor 落 MDX 与 frontmatter，未来 OpsPilot 汇总周报与 devlog 草稿；**人类始终 review**，再手动迁入 `src/content/` 发布。

- **草稿区**：`content-drafts/`（不参与 Astro 构建，见下文）。  
- **正式区**：`src/content/`（Content Collections）。  
- **过滤规则**：`src/lib/contentFilters.ts`（公开列表 = `published` + `draft=false` + `visibility=public` + `humanReviewed=true` + `reviewStatus≠unreviewed`）。  
- **详细流程与安全边界**：[docs/ai-publishing-workflow.md](./docs/ai-publishing-workflow.md)。

## 本地开发

要求：Node **>= 20.3**（推荐 **22 LTS**）。

```bash
npm install
npm run dev
```

常用命令：

```bash
npm run build    # 生产构建 → dist/
npm run preview  # 本地静态预览（需先 build）
npm run check    # Astro + TypeScript 检查
npm run check:content  # frontmatter 与正文基础质量（见 scripts/check-content.mjs）
npm run verify   # 发布前一键校验（check:content + check + build）
```

**预览构建产物（短时）：**

```bash
npm run build && npm run preview -- --host 127.0.0.1 --port 4321
```

在浏览器打开终端提示的本地地址即可验证页面、`/rss.xml`、`/search-index.json` 等。

## 内容写作流程

### 直接写正式稿

1. 在 `src/content/<collection>/` 下新增或编辑 `.mdx`。  
2. 填写 frontmatter（`src/content/config.ts`）。  
3. 对外展示需满足：`draft: false`、`status: published`、`visibility: public`、`humanReviewed: true`、`reviewStatus: reviewed`（或由 schema 默认补全）。  
4. `npm run check:content` → `npm run check` → `npm run dev` / `npm run build`。

### 先写草稿再发布（推荐）

1. 在 `content-drafts/<子目录>/` 用 Markdown 写作（可参考 `templates/`）。  
2. 保持 `draft: true`，`reviewStatus: unreviewed` / `needs_revision` 均可。  
3. 人类 review 通过后，**移动**到 `src/content/` 对应 collection，并改为可公开发布字段（见 [docs/ai-publishing-workflow.md](./docs/ai-publishing-workflow.md) §6）。  
4. 再跑 `npm run check:content` 与 `npm run build`。

### Industry 写作规范（新增）

`src/content/industry/*.mdx` 需要填写 `industryTrack`：

- `llm`：大模型、模型迭代、训练/推理 infra、能力边界、模型产品化趋势
- `agent`：Agent 框架、Agent Infra、工具调用、记忆、工作流、评估、安全边界、产品化落地

建议在标题与摘要中明确观察对象与结论方向，便于 `/industry` 双板块与 `/search` badge 归类展示。

## `content-drafts/` 说明

与 `src/content/` **完全分离**，不会被 Astro glob 进 collection，也不会出现在线上列表、RSS、search-index。

建议子目录：

- `notes/`、`industry/`、`updates/`、`project-logs/`、`weekly-digests/`（可按需增删）

仓库内带有 **示例草稿**（文件名含 `example`），仅作流程演示。

## `templates/` 说明

根目录 `templates/` 下放可复制模板（`.md`），含完整 frontmatter 占位与正文小节标题：

- `technical-note.md` — 技术笔记结构  
- `industry-observation.md` — 行业观察结构  
- `project-devlog.md` — 项目 devlog  
- `weekly-digest.md` — 周报 digest  
- `short-update.md` — 短动态  

**模板文件不参与构建**；复制到 `content-drafts/` 或 `src/content/` 后再改。

## 发布前 checklist

- [ ] `npm run check:content`（0 errors）  
- [ ] `npm run verify` 通过  
- [ ] 人类 review：事实、敏感信息、结论、语气  
- [ ] `draft: false`  
- [ ] `status: published`（若对公）  
- [ ] `humanReviewed: true`  
- [ ] `reviewStatus: reviewed`  
- [ ] `visibility: public`（若对公）  

## 如何新增内容

| Collection | 目录 | 说明 |
|------------|------|------|
| notes | `src/content/notes/` | 技术笔记；详情路由 `/notes/[slug]`，`slug` 为文件名（不含扩展名） |
| industry | `src/content/industry/` | 行业观察；`/industry/[slug]` |
| updates | `src/content/updates/` | 短动态；无单独详情页，聚合在 `/now` |
| projects | `src/content/projects/` | 项目；`/projects/[slug]`，含 `projectStatus`、`techStack` 等字段 |

标签写入各条目的 `tags`（及 projects 可选 `relatedTags`）后，构建会自动出现在 `/tags` 与 `/tags/[tag]`（URL 使用 `encodeURIComponent`）。

## RSS / Sitemap / Search

- **RSS**：`src/pages/rss.xml.ts`，构建输出 `/rss.xml`。仅包含 **notes** 与 **industry** 中通过 `contentFilters` 的公开已发布条目（与首页列表规则一致）。  
- **Sitemap**：由 `@astrojs/sitemap` 根据 `astro.config.mjs` 中的 `site` 生成 `dist/sitemap-index.xml` 与分片 `sitemap-0.xml`。  
- **robots.txt**：`public/robots.txt` 中的 `Sitemap:` 需与生产域名一致；本地默认与 `site` 一致为 `https://dawellab.pages.dev/sitemap-index.xml`。部署到自定义域名时请同步修改 `astro.config.mjs` 的 `site` 与 `public/robots.txt`。  
- **搜索**：`src/pages/search-index.json.ts` 生成 `/search-index.json`；`/search` 页面通过内联脚本拉取该 JSON 并在浏览器内做简单 `includes` 匹配（字段：title、summary、tags、type）。**无需环境变量、无后端。**

## 环境变量

当前仓库**不依赖**任何构建或运行时环境变量。若后续接入分析、预览密码等，再在 Cloudflare Pages 项目设置里添加。

## Cloudflare Pages 部署

1. 将仓库连接到 Cloudflare Pages（或上传 `dist` 的 CI 产物）。  
2. **构建设置**：  
   - Build command: `npm run build`  
   - Build output directory: `dist`  
   - Root directory: 仓库根（含 `package.json`）  
3. **Node 版本**：在 Pages 环境变量中设置 `NODE_VERSION=22`（或与本地一致的 LTS），或使用项目 `package.json` 的 `engines` 供平台识别。  
4. **站点 URL**：在 `astro.config.mjs` 中将 `site` 改为你的生产域名（含 `https://`），并更新 `public/robots.txt` 中的 `Sitemap:` 行；重新部署后 RSS 与 sitemap 中的绝对链接会一致。  
5. 本项目为**纯静态**站点，无需 Cloudflare Workers 适配器即可部署到 Pages；若未来需要 SSR/边缘逻辑，再评估 `@astrojs/cloudflare`。

**Workers**：当前无 Workers 专用代码；Pages 默认即将静态资源与 HTML 从边缘缓存即可。

## 目录结构（节选）

```
.
├── content-drafts/      # 草稿（不进入 Astro）
├── templates/           # 写作模板（不进入 Astro）
├── docs/
│   └── ai-publishing-workflow.md
├── scripts/
│   └── check-content.mjs
├── public/
│   └── robots.txt
├── src/
│   ├── components/
│   ├── content/
│   │   └── config.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ArticleLayout.astro
│   ├── lib/
│   │   ├── readingTime.ts
│   │   ├── tagUrl.ts
│   │   ├── getAllTags.ts
│   │   └── contentFilters.ts
│   ├── pages/
│   │   ├── rss.xml.ts
│   │   ├── search-index.json.ts
│   │   ├── search.astro
│   │   ├── archive.astro
│   │   ├── tags.astro
│   │   └── tags/[tag].astro
│   └── styles/
├── astro.config.mjs
└── package.json
```

## 当前阶段功能（摘要）

- Content Collections：`notes`、`industry`、`updates`、`projects`  
- 文章排版：`ArticleLayout` + `.article-prose`（标题、段落、引用、表格、代码块等）  
- 上一篇/下一篇、基于标签的 Related（同 collection）  
- 标签索引 `/tags`、标签聚合 `/tags/[tag]`  
- 归档 `/archive`（notes + industry 按年）  
- 本地搜索 `/search` + `/search-index.json`  
- SEO：`BaseLayout` 支持 title / description / canonical / image / og:type  
- RSS 与 sitemap  
- `npm run check:content` 内容门禁

## 许可

个人项目；版权见页脚说明。

## DeepSeek Proxy Smoke Test

This line was added by Cursor through the DeepSeek proxy.
