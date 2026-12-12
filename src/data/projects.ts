import type { Locale } from '../lib/i18n';

interface ProjectCopy {
  description: string;
  role: string;
  /** Short labels for the home server rack. */
  tags: readonly string[];
  /** Notable parts, shown as chips on the Projects page. */
  highlights: readonly string[];
}

interface Project {
  id: string;
  name: string;
  url: string;
  status: 'active';
  /** Year the project started. */
  since: string;
  copy: Record<Locale, ProjectCopy>;
}

export const projects = [
  {
    id: 'jianyuelab',
    name: 'JianyueLab',
    url: 'https://jianyuelab.co',
    status: 'active',
    since: '2025',
    copy: {
      en: {
        description: 'A telecommunications and computing company: IP transit, IP address resources as a RIPE NCC member and sponsoring LIR, software, and UK company filings.',
        role: 'Founder & CEO',
        tags: ['Telecommunications', 'IP transit', 'Computing'],
        highlights: ['IP transit (full BGP, RPKI)', 'ASN & IPv6 resources', '24/7 NOC', 'Software & network automation'],
      },
      ja: {
        description: '通信とコンピューティングの企業。IP トランジット、RIPE NCC メンバー・スポンサリング LIR としての IP アドレス資源、ソフトウェア、英国の会社登記手続きを手がける。',
        role: '創業者・CEO',
        tags: ['通信', 'IP トランジット', 'コンピューティング'],
        highlights: ['IP トランジット（フル BGP・RPKI）', 'ASN・IPv6 資源', '24 時間 NOC', 'ソフトウェア・ネットワーク自動化'],
      },
      zh: {
        description: '通信与计算公司：提供 IP 转接、作为 RIPE NCC 会员与赞助 LIR 的 IP 地址资源、软件开发，以及英国公司申报服务。',
        role: '创始人兼 CEO',
        tags: ['通信', 'IP 转接', '计算'],
        highlights: ['IP 转接（BGP 全表、RPKI）', 'ASN 与 IPv6 资源', '24/7 NOC', '软件与网络自动化'],
      },
    },
  },
  {
    id: 'postal-wiki',
    name: 'Postal Wiki',
    url: 'https://postal.wiki',
    status: 'active',
    since: '2023',
    copy: {
      en: {
        description: 'Chinese and English wikis on postal services, postal rules and standards, and postcards, with one search across both.',
        role: 'Founder & Site Administrator',
        tags: ['Wiki', 'Community', 'Postal'],
        highlights: ['Chinese & English wikis', 'Cross-wiki search', 'Postal rules & standards', 'MediaWiki'],
      },
      ja: {
        description: '郵便サービス、郵便の規則と標準、ポストカードを扱う中国語版と英語版の Wiki。両方を横断して検索できる。',
        role: '創設者',
        tags: ['Wiki', 'コミュニティ', '郵便'],
        highlights: ['中国語・英語の Wiki', '横断検索', '郵便の規則と標準', 'MediaWiki'],
      },
      zh: {
        description: '涵盖邮政业务、邮政规章标准与明信片的中英文百科，可在两种语言之间统一搜索。',
        role: '创始人兼站长',
        tags: ['百科', '社区', '邮政'],
        highlights: ['中英文百科', '跨站搜索', '邮政规章与标准', 'MediaWiki'],
      },
    },
  },
  {
    id: 'can',
    name: 'Cerulean Aviation Network',
    url: 'https://ceruleanavi.net',
    status: 'active',
    since: '2025',
    copy: {
      en: {
        description: 'A friendly, open flight simulation network for pilots and controllers, formerly Airway Simulation Network (AirwaySN).',
        role: 'Director, co-founder',
        tags: ['Aviation', 'Community', 'Simulation'],
        highlights: ['Live radar', 'Controller roster', 'Training & exams', 'One account for flying and controlling'],
      },
      ja: {
        description: 'パイロットと管制官のための、友好的でオープンなフライトシミュレーションネットワーク。旧称 Airway Simulation Network（AirwaySN）。',
        role: 'ディレクター・共同創設者',
        tags: ['航空', 'コミュニティ', 'シミュレーション'],
        highlights: ['リアルタイムレーダー', '管制官名簿', '訓練と試験', '飛行も管制も 1 つのアカウントで'],
      },
      zh: {
        description: '友好、开放、有热情的模拟飞行连飞平台，面向飞行员与管制员，原名 Airway Simulation Network（AirwaySN）。',
        role: '主管、联合创始人',
        tags: ['航空', '社区', '模拟飞行'],
        highlights: ['实时雷达', '管制员名录', '培训与考试', '一个账号涵盖飞行与管制'],
      },
    },
  },
] as const satisfies readonly Project[];
