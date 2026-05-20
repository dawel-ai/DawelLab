export type Lang = 'zh' | 'en';

export const ui = {
  zh: {
    nav: {
      home: '首页',
      notes: '技术笔记',
      projects: '项目',
      now: '近况',
      about: '关于',
      more: '更多',
      industry: '行业观察',
      tags: '标签',
      archive: '归档',
      search: '搜索',
    },
    theme: {
      label: '外观',
      light: '浅色',
      dark: '深色',
    },
    language: {
      label: '语言',
      zh: '中文',
      en: 'English',
    },
    article: {
      tocTitle: '本文目录',
      tocEmpty: '暂无章节标题',
      metaTitle: '文章信息',
      metaType: '类型',
      metaReading: '阅读',
      metaMinRead: ' 分钟',
      metaDate: '日期',
      metaStarted: '启动',
      metaUpdated: '更新',
      tagsTitle: '标签',
      prev: '上一篇',
      next: '下一篇',
      related: '相关文章',
    },
    footer: {
      tagline:
        '个人技术实验室与公开知识库：AI Infra、Agent Workflow、Quant System、工程实践与行业信号。',
      links: '链接',
      github: 'GitHub',
      email: 'Email',
      rss: 'RSS',
      about: '关于',
      copyright: '保留所有权利',
    },
    home: {
      heroTitle:
        '面向 AI 基础设施、智能体、量化系统与技术观察的个人实验室。',
      heroSubtitle:
        '记录我的技术构建、行业观察、项目日志和思考轨迹。公开知识库与个人研发控制台，而非传统博客排版。',
      readNotes: '阅读笔记',
      viewProjects: '查看项目',
      currentFocus: '当前关注',
      currentFocusDesc: 'Personal Build Log 的主轴：把研究、工程与运行串成可复用系统。',
      latestUpdates: '最新动态',
      latestUpdatesDesc: '短动态与构建日志，来自 updates 集合。',
      openNow: '打开近况',
      featuredNotes: '精选笔记',
      featuredNotesDescFeatured: '精选技术笔记；其余完整列表见 Notes。',
      featuredNotesDescFallback: '当前无精选条目，展示最近发布的笔记。',
      allNotes: '全部笔记',
      industrySignals: '行业信号',
      industrySignalsDesc: '行业结构、产品与基础设施的长期观察。',
      allSignals: '全部观察',
      projectMap: '项目地图',
      projectMapDesc: '长期项目与实验场：AtlasCore、OpsPilot 与本站点 DawelLab。',
      projectIndex: '项目索引',
      contact: '联系方式',
      contactDesc: '仓库、订阅与关于页入口（占位链接可按需替换）。',
      noUpdates: '暂无已发布动态。',
      githubDesc: '代码与实验仓库',
      emailDesc: '联系与协作',
      rssDesc: '订阅更新',
      aboutDesc: '站点与作者说明',
    },
    pages: {
      notes: {
        title: '技术笔记',
        description: '从 Content Collections 读取已发布条目；草稿与未发布状态不会出现在此列表。',
      },
      industry: {
        title: '行业观察',
        description: '跟踪大模型与 Agent 方向的技术迭代、产品变化和产业信号。',
        llmTitle: '大模型',
        llmDesc:
          '记录大模型的最新迭代路径、技术路线、训练与推理基础设施、能力边界、产品化趋势。',
        llmEmpty: '大模型板块暂无已发布内容。',
        agentTitle: 'Agent',
        agentDesc:
          '记录 Agent 框架、Agent Infra、工具调用、记忆、工作流、评估、安全边界，以及 Agent 正在解决什么问题。',
        agentEmpty: 'Agent 板块暂无已发布内容。',
      },
      projects: {
        title: '项目',
        description: '项目卡片由 projects 集合生成；详情页展示 MDX 正文与元数据。',
      },
      now: {
        title: '近况',
        description: '短动态来自 updates 集合，按时间倒序；不设单独详情页。',
      },
      tags: {
        title: '标签',
        description: '静态标签索引：点击标签查看跨内容类型的条目列表。',
      },
      archive: {
        title: '归档',
        description: '仅包含 notes 与 industry 已发布内容；年份内按日期倒序。',
      },
      search: {
        title: '搜索',
        description:
          '加载构建时生成的 search-index.json，在浏览器内即时过滤；无后端、无第三方检索服务。',
        query: '关键词',
        placeholder: '输入关键词…',
        loading: '加载索引中…',
        loaded: '已加载 {count} 条索引。',
        loadedHint: '已加载 {count} 条索引。输入关键词开始搜索。',
        loadFailed: '索引加载失败，请稍后重试。',
        results: '「{q}」→ {count} 条结果',
      },
      about: {
        title: '关于 DawelLab',
        intro:
          'DawelLab 是个人技术实验室站点，用于沉淀个人动态、技术想法、行业观察、项目日志与长期技术资产。这里更偏向「研发工作台」与「实验记录」，而不是传统意义上的资讯博客。',
        focus: '关注方向',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      notes: 'Notes',
      projects: 'Projects',
      now: 'Now',
      about: 'About',
      more: 'More',
      industry: 'Industry',
      tags: 'Tags',
      archive: 'Archive',
      search: 'Search',
    },
    theme: {
      label: 'Theme',
      light: 'Light',
      dark: 'Dark',
    },
    language: {
      label: 'Language',
      zh: '中文',
      en: 'English',
    },
    article: {
      tocTitle: 'On this page',
      tocEmpty: 'No headings yet',
      metaTitle: 'Article meta',
      metaType: 'Type',
      metaReading: 'Reading',
      metaMinRead: ' min',
      metaDate: 'Date',
      metaStarted: 'Started',
      metaUpdated: 'Updated',
      tagsTitle: 'Tags',
      prev: 'Previous',
      next: 'Next',
      related: 'Related articles',
    },
    footer: {
      tagline:
        'Personal lab and public knowledge base: AI infra, agent workflows, quant systems, engineering practice, and industry signals.',
      links: 'Links',
      github: 'GitHub',
      email: 'Email',
      rss: 'RSS',
      about: 'About',
      copyright: 'All rights reserved',
    },
    home: {
      heroTitle:
        'Personal lab for AI infra, agents, quant systems, and technology observations.',
      heroSubtitle:
        'A build log of systems, industry notes, project traces, and thinking — a personal R&D console, not a traditional blog layout.',
      readNotes: 'Read Notes',
      viewProjects: 'View Projects',
      currentFocus: 'Current Focus',
      currentFocusDesc:
        'The spine of the Personal Build Log: research, engineering, and operations as reusable systems.',
      latestUpdates: 'Latest Updates',
      latestUpdatesDesc: 'Short updates and build notes from the updates collection.',
      openNow: 'Open Now',
      featuredNotes: 'Featured Notes',
      featuredNotesDescFeatured: 'Curated technical notes; see Notes for the full list.',
      featuredNotesDescFallback: 'No featured entries yet — showing the latest published notes.',
      allNotes: 'All notes',
      industrySignals: 'Industry Signals',
      industrySignalsDesc: 'Long-form observations on industry structure, products, and infrastructure.',
      allSignals: 'All signals',
      projectMap: 'Project Map',
      projectMapDesc: 'Long-running projects: AtlasCore, OpsPilot, and this site — DawelLab.',
      projectIndex: 'Project index',
      contact: 'Contact / Links',
      contactDesc: 'Repositories, feed, and about page (replace placeholder links as needed).',
      noUpdates: 'No published updates yet.',
      githubDesc: 'Code and experiment repos',
      emailDesc: 'Contact and collaboration',
      rssDesc: 'Subscribe to updates',
      aboutDesc: 'Site and author',
    },
    pages: {
      notes: {
        title: 'Notes',
        description:
          'Published entries from Content Collections; drafts and unpublished items are excluded.',
      },
      industry: {
        title: 'Industry',
        description:
          'Tracking technical iteration, product shifts, and industry signals across LLMs and Agents.',
        llmTitle: 'Large language models',
        llmDesc:
          'Iteration paths, training and inference infrastructure, capability boundaries, and productization trends.',
        llmEmpty: 'No published LLM track posts yet.',
        agentTitle: 'Agent',
        agentDesc:
          'Frameworks, Agent Infra, tools, memory, workflows, evaluation, safety boundaries, and open problems.',
        agentEmpty: 'No published Agent track posts yet.',
      },
      projects: {
        title: 'Projects',
        description: 'Project cards from the projects collection; detail pages render MDX and metadata.',
      },
      now: {
        title: 'Now',
        description: 'Short updates from the updates collection, newest first; no per-item detail pages.',
      },
      tags: {
        title: 'Tags',
        description: 'Static tag index across notes, industry, projects, and updates.',
      },
      archive: {
        title: 'Archive',
        description: 'Published notes and industry posts only, grouped by year, newest first within each year.',
      },
      search: {
        title: 'Search',
        description:
          'Loads search-index.json at build time and filters in the browser — no backend or third-party search.',
        query: 'Query',
        placeholder: 'Type keywords…',
        loading: 'Loading index…',
        loaded: '{count} items indexed.',
        loadedHint: '{count} items indexed. Type to search.',
        loadFailed: 'Failed to load index. Try again later.',
        results: '「{q}」→ {count} results',
      },
      about: {
        title: 'About DawelLab',
        intro:
          'DawelLab is a personal technology lab for updates, ideas, industry notes, project logs, and long-term technical assets — closer to an R&D workbench than a news blog.',
        focus: 'Focus areas',
      },
    },
  },
} as const;

export type UiTree = (typeof ui)['zh'];

export function t(lang: Lang, key: string): string {
  const parts = key.split('.');
  let cur: unknown = ui[lang];
  for (const part of parts) {
    if (cur && typeof cur === 'object' && part in (cur as object)) {
      cur = (cur as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  return typeof cur === 'string' ? cur : key;
}

export function formatMessage(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}
