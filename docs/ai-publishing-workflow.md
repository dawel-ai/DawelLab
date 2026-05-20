# DawelLab AI-assisted publishing workflow

本文描述 DawelLab **目标态**内容生产分工：ChatGPT、Cursor、未来 OpsPilot 与人类 review 的边界。**当前仓库不接入任何真实 LLM API**，不设后台、数据库与自动发布。

## 1. 内容生产目标

- 把「想法 → 大纲 → 草稿 → 可发布 MDX」拆成可重复流水线。
- 草稿与正式内容**物理隔离**：`content-drafts/` 不进 Astro collection；`src/content/` 经 schema + `npm run check:content` 后才合并进站点。
- 所有公开列表、RSS、搜索索引统一使用 `src/lib/contentFilters.ts` 中的规则（`draft=false`、`status=published`、`visibility=public`、`humanReviewed=true`、`reviewStatus≠unreviewed`）。

## 2. ChatGPT 的角色

- **选题**：根据 AtlasCore / OpsPilot / 行业信号列出可选题目与受众。
- **大纲**：输出 H2 结构与每节要点，便于 Cursor 落 MDX。
- **初稿**：长文草稿可先进 `content-drafts/`，使用模板骨架填充。
- **观点打磨**：对比不同论点，标注「需人类核实」的事实句。

## 3. Cursor 的角色

- 将 Markdown 转为 **MDX**，补齐 `src/content/config.ts` 所需 frontmatter。
- 运行 `npm run check`、`npm run check:content`、`npm run build` 做本地门禁。
- 结构化改稿：标题层级、列表、代码块语言标记、内部链接路径。
- **禁止**在未 review 情况下把 `content-drafts/` 直接改名为线上路径「假装已发布」。

## 4. OpsPilot 未来角色（规划）

- 汇总 AtlasCore / OpsPilot **周报**草稿到 `content-drafts/weekly-digests/`。
- 从 PR、issue、CI 生成 **project devlog** 草稿 → `content-drafts/project-logs/`。
- 抓取公开信息生成 **行业观察** 草稿 → `content-drafts/industry/`（须标 `aiGenerated: true`）。
- 仍由人类执行「移动至 `src/content/` + 改 frontmatter」的最后一步。

## 5. 人类 review 标准

- **事实准确**：数字、版本、人名、公司状态可查证。
- **无敏感信息泄漏**：内网 host、凭证、客户未公开数据不得出现。
- **无未经确认的结论**：不确定处写「待验证」或删除。
- **观点清晰**：段落有主句，避免空泛形容词堆叠。
- **可公开发布**：符合 DawelLab 定位与语气。

## 6. Draft → Published 流程

1. 在 `content-drafts/<类型>/` 生成或粘贴草稿（保持 `draft: true`）。
2. 人类按 §5 标准 review，必要时改 `reviewStatus: needs_revision` 再迭代。
3. 通过后，将文件 **移动** 到 `src/content/<collection>/`（如 `notes/`、`industry/`）。
4. 更新 frontmatter：
   - `draft: false`
   - `status: published`
   - `reviewStatus: reviewed`
   - `humanReviewed: true`
   - `visibility: public`（若对公）
   - `aiGenerated` 按实际情况保留 `true/false`
5. 运行 `npm run check:content` → `npm run check` → `npm run build`。
6. Git 提交并由 CI/Pages 部署（仍无自动发布按钮）。

## 7. 安全边界（必须遵守）

- **禁止**自动发布未经人类 review 的内容。
- **禁止**脚本或 Agent **批量改写**已 `published` 且 `humanReviewed: true` 的历史文章（除非走 PR + review）。
- **禁止**在仓库任何位置写入 **API key、token、密码、私钥、cookie、会话串**。
- **禁止**发布未确认的私人信息与他人隐私。
- **禁止**在本轮任务范围内接入真实 LLM API key；未来若接入，须用环境变量 + CI secret，且不得提交进 Git。

## 8. 未来可扩展方向

- OpsPilot 驱动的 weekly digest 与 changelog 草稿。
- 行业观察「监听列表」→ 草稿 → 人类删改后入库。
- Newsletter / 邮件列表（仍建议静态生成 + 第三方发送服务，而非自建大后端）。

## 9. 相关路径速查

| 路径 | 用途 |
|------|------|
| `content-drafts/` | 仅草稿，不参与 Astro 构建 |
| `src/content/` | 正式 Content Collections |
| `templates/` | 人类/AI 复用的 frontmatter + 正文结构 |
| `scripts/check-content.mjs` | 本地内容门禁 |
| `src/lib/contentFilters.ts` | 站点公开条目过滤规则（单一事实来源） |
