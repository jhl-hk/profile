import type { Locale } from '../lib/i18n';

interface ProjectCopy {
  description: string;
  role: string;
  /** Notable parts, shown as chips on the Projects page. */
  highlights: readonly string[];
}

interface Project {
  id: string;
  name: string;
  url: string;
  /** Short labels for the home server rack. */
  tags: readonly string[];
  status: 'active';
  /** Year the project started. */
  since: string;
  copy: Record<Locale, ProjectCopy>;
}

interface PersonalProject {
  id: string;
  name: string;
  /** Public repository under the personal GitHub account. */
  repo: string;
  copy: Record<Locale, { description: string }>;
}

export const projects = [
  {
    id: 'jianyuelab',
    name: 'JianyueLab',
    url: 'https://jianyuelab.co',
    tags: ['Telecommunications', 'IP transit', 'Computing'],
    status: 'active',
    since: '2025',
    copy: {
      en: {
        description: 'A telecommunications and computing company: IP transit, IP address resources as a RIPE NCC member and sponsoring LIR, software, and UK company filings.',
        role: 'Founder & CEO',
        highlights: ['IP transit (full BGP, RPKI)', 'ASN & IPv6 resources', '24/7 NOC', 'Software & network automation'],
      },
      ja: {
        description: '通信とコンピューティングの企業。IP トランジット、RIPE NCC メンバー・スポンサリング LIR としての IP アドレス資源、ソフトウェア、英国の会社登記手続きを手がける。',
        role: '創業者・CEO',
        highlights: ['IP トランジット（フル BGP・RPKI）', 'ASN・IPv6 資源', '24 時間 NOC', 'ソフトウェア・ネットワーク自動化'],
      },
      zh: {
        description: '通信与计算公司：提供 IP 转接、作为 RIPE NCC 会员与赞助 LIR 的 IP 地址资源、软件开发，以及英国公司申报服务。',
        role: '创始人兼 CEO',
        highlights: ['IP 转接（全表 BGP、RPKI）', 'ASN 与 IPv6 资源', '24/7 NOC', '软件与网络自动化'],
      },
    },
  },
  {
    id: 'postal-wiki',
    name: 'Postal Wiki',
    url: 'https://postal.wiki',
    tags: ['Wiki', 'Community', 'Postal'],
    status: 'active',
    since: '2023',
    copy: {
      en: {
        description: 'Chinese and English wikis on postal services, postal rules and standards, and postcards, with one search across both.',
        role: 'Founder',
        highlights: ['Chinese & English wikis', 'Cross-wiki search', 'Postal rules & standards', 'MediaWiki'],
      },
      ja: {
        description: '郵便サービス、郵便の規則と標準、ポストカードを扱う中国語版と英語版の Wiki。両方を横断して検索できる。',
        role: '創設者',
        highlights: ['中国語・英語の Wiki', '横断検索', '郵便の規則と標準', 'MediaWiki'],
      },
      zh: {
        description: '涵盖邮政业务、邮政规章标准与明信片的中英文百科，可在两种语言之间统一搜索。',
        role: '创始人',
        highlights: ['中英文百科', '跨站搜索', '邮政规章与标准', 'MediaWiki'],
      },
    },
  },
  {
    id: 'can',
    name: 'Cerulean Aviation Network',
    url: 'https://ceruleanavi.net',
    tags: ['Aviation', 'Community', 'Simulation'],
    status: 'active',
    since: '2025',
    copy: {
      en: {
        description: 'A friendly, open flight simulation network for pilots and controllers, formerly Airway Simulation Network (AirwaySN).',
        role: 'Director, co-founder',
        highlights: ['Live radar', 'Controller roster', 'Training & exams', 'One account for flying and controlling'],
      },
      ja: {
        description: 'パイロットと管制官のための、友好的でオープンなフライトシミュレーションネットワーク。旧称 Airway Simulation Network（AirwaySN）。',
        role: 'ディレクター・共同創設者',
        highlights: ['リアルタイムレーダー', '管制官名簿', '訓練と試験', '飛行も管制も 1 つのアカウントで'],
      },
      zh: {
        description: '友好、开放、有热情的模拟飞行连飞平台，面向飞行员与管制员，原名 Airway Simulation Network（AirwaySN）。',
        role: '总监、联合创始人',
        highlights: ['实时雷达', '管制员名录', '培训与考试', '一个账号涵盖飞行与管制'],
      },
    },
  },
] as const satisfies readonly Project[];

/** Personal open-source work on github.com/jhl-hk. Company projects stay out of this list. */
export const personalProjects = [
  {
    id: 'tally',
    name: 'tally',
    repo: 'https://github.com/jhl-hk/tally',
    copy: {
      en: { description: 'Personal AI usage analytics across devices.' },
      ja: { description: 'デバイスをまたいだ個人の AI 利用分析。' },
      zh: { description: '跨设备的个人 AI 使用分析。' },
    },
  },
  {
    id: 'nix-config',
    name: 'nix-config',
    repo: 'https://github.com/jhl-hk/nix-config',
    copy: {
      en: { description: 'nix-darwin and home-manager flake for five machines.' },
      ja: { description: '5 台のマシンを管理する nix-darwin と home-manager の flake。' },
      zh: { description: '管理五台机器的 nix-darwin 与 home-manager flake。' },
    },
  },
  {
    id: 'profile',
    name: 'profile',
    repo: 'https://github.com/jhl-hk/profile',
    copy: {
      en: { description: 'This site: an Astro personal site and blog in three languages.' },
      ja: { description: 'このサイト。Astro で作った 3 か国語の個人サイトとブログ。' },
      zh: { description: '本站：用 Astro 构建的三语个人网站与博客。' },
    },
  },
] as const satisfies readonly PersonalProject[];
