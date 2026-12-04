export interface SiteEntry {
  id: string;
  model: string;
  channel: string;
  url: string;
  date: string;
}

export interface VendorGroup {
  id: string;
  vendor: string;
  accent: string;
  sites: SiteEntry[];
}

export const VENDOR_GROUPS: VendorGroup[] = [
  {
    id: 'openai',
    vendor: 'OpenAI',
    accent: '#10A37F',
    sites: [
      {
        id: 'gpt62sol',
        model: 'GPT-6.2 Sol',
        channel: 'gpt',
        url: 'https://gpt62sol.team-dogs.xswt.fyi',
        date: '2026-12-04',
      },
      {
        id: 'gpt62astra',
        model: 'GPT-6.2 Astra',
        channel: 'gpt',
        url: 'https://gpt62astra.team-dogs.xswt.fyi',
        date: '2026-12-04',
      },
    ],
  },
  {
    id: 'google',
    vendor: 'Google',
    accent: '#4285F4',
    sites: [
      {
        id: 'gmn4h',
        model: 'Gemini 4 Hydrogen',
        channel: 'agy（官方）',
        url: 'https://gmn4h.team-dogs.xswt.fyi',
        date: '2026-12-04',
      },
      {
        id: 'gmn4ne',
        model: 'Gemini 4 Neon',
        channel: 'agy（官方）',
        url: 'https://gmn4ne.team-dogs.xswt.fyi',
        date: '2026-12-04',
      },
      {
        id: 'gmn4c',
        model: 'Gemini 4 Carbon',
        channel: 'agy（官方）',
        url: 'https://gmn4c.team-dogs.xswt.fyi',
        date: '2026-12-04',
      },
    ],
  },
  {
    id: 'xai',
    vendor: 'xAI',
    accent: '#F3F4F6',
    sites: [
      {
        id: 'ocgo-grok47',
        model: 'Grok 4.7',
        channel: 'ocgo',
        url: 'https://ocgo-grok47.team-dogs.xswt.fyi',
        date: '2026-11-09',
      },
    ],
  },
  {
    id: 'zhipu',
    vendor: 'Zhipu AI',
    accent: '#38BDF8',
    sites: [
      {
        id: 'ocgo-glm53f',
        model: 'GLM-5.3 Flash',
        channel: 'ocgo',
        url: 'https://ocgo-glm53f.team-dogs.xswt.fyi',
        date: '2026-11-04',
      },
    ],
  },
  {
    id: 'tencent',
    vendor: 'Tencent',
    accent: '#22C55E',
    sites: [
      {
        id: 'wkbd-hy4',
        model: 'Hunyuan 4',
        channel: 'wkbd',
        url: 'https://wkbd-hy4.team-dogs.xswt.fyi',
        date: '2026-11-04',
      },
      {
        id: 'wkbd-hy4preview',
        model: 'Hunyuan 4 Preview',
        channel: 'wkbd',
        url: 'https://wkbd-hy4preview.team-dogs.xswt.fyi',
        date: '2026-10-24',
      },
    ],
  },
  {
    id: 'minimax',
    vendor: 'MiniMax',
    accent: '#F97382',
    sites: [
      {
        id: 'wkbd-minimaxm4',
        model: 'MiniMax M4',
        channel: 'wkbd',
        url: 'https://wkbd-minimaxm4.team-dogs.xswt.fyi',
        date: '2026-12-04',
      },
    ],
  },
  {
    id: 'deepseek',
    vendor: 'DeepSeek',
    accent: '#6366F1',
    sites: [
      {
        id: 'ds-dsv41f',
        model: 'DeepSeek V4.1 Flash',
        channel: 'ds',
        url: 'https://ds-dsv41f.team-dogs.xswt.fyi',
        date: '2026-10-24',
      },
    ],
  },
];

export const TASK_PROMPT = `请你为一家名为 **Team Dogs** 的虚构电竞俱乐部设计并制作完整的官方网站。

网站应以世界顶级电竞俱乐部官网为标准，请你将 Team Dogs 视为一家真实运营、具有国际影响力的综合性电竞俱乐部。网站的细节与具体内容由你自行决定。

## 一、至少包含
1. 俱乐部首页
2. 多电竞分部
3. 成员信息
4. 赛事相关
5. 新闻资讯
6. 俱乐部介绍
7. 周边商城
8. 商业合作

## 二、具体要求
1. 网站应具备现代且独特的视觉效果与设计。
2. 网站应具备合理的架构。
3. 网站应提供优秀的交互体验。
4. 网站具体内容可以虚构，但应具有真实电竞俱乐部的可信度、丰富度和一致性。
5. 兼顾不同设备的浏览体验。
6. 鼓励独立的创意表达。
7. 可以参考现实中知名电竞俱乐部的网站。
8. 提供可互相切换的中文界面和英文界面。`;
