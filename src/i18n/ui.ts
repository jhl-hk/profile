import type { Locale } from '../lib/i18n';

export interface UiCopy {
  nav: {
    home: string;
    projects: string;
    about: string;
    blog: string;
    links: string;
  };
  actions: {
    viewProjects: string;
    viewAll: string;
    readMore: string;
    getInTouch: string;
    sendEmail: string;
    backHome: string;
    copy: string;
    copied: string;
  };
  home: {
    eyebrow: string;
    introduction: string;
    featuredProjects: string;
    recentWriting: string;
    now: string;
    board: {
      title: string;
      date: string;
      flight: string;
      destination: string;
      status: string;
      boarding: string;
      departed: string;
      duration: string;
      language: string;
    };
  };
  blog: {
    title: string;
    empty: string;
    browseEnglish: string;
    featured: string;
    sample: string;
    search: string;
    searchPlaceholder: string;
    filters: string;
    topics: string;
    allTopics: string;
    resultCount: string;
    noResults: string;
    tableOfContents: string;
    translations: string;
    previous: string;
    next: string;
    updated: string;
  };
  projects: {
    title: string;
    introduction: string;
    tags: string;
    active: string;
    externalProject: string;
  };
  links: {
    title: string;
    introduction: string;
    groups: {
      bffs: string;
      friends: string;
    };
    visit: string;
    thisSite: string;
    thisSiteIntroduction: string;
    siteName: string;
    siteUrl: string;
    avatar: string;
    description: string;
    guidelines: string;
    guidelineItems: readonly string[];
    apply: string;
    applyIntroduction: string;
    applyItems: readonly string[];
    showYaml: string;
    emailMe: string;
    emailSubject: string;
  };
  about: {
    title: string;
    description: string;
    work: string;
    projects: string;
    education: string;
    skills: string;
    certifications: string;
    biography: string;
    business: string;
    technical: string;
    languages: string;
    skillGroups: Record<'programming' | 'web' | 'native' | 'infrastructure', string>;
    interests: string;
    skillsAndInterests: string;
    onThisPage: string;
    present: string;
  };
  notFound: {
    title: string;
    description: string;
    terminal: string;
    unreachable: string;
  };
  accessibility: {
    skipToContent: string;
    primaryNavigation: string;
    languageSwitcher: string;
    socialLinks: string;
    themeSwitcher: string;
    lightTheme: string;
    darkTheme: string;
    translationUnavailable: string;
    breadcrumb: string;
  };
  footer: {
    copyright: string;
    poweredBy: { before: string; after: string };
    connection: string;
    cached: string;
  };
}

const uiCopy: Record<Locale, UiCopy> = {
  en: {
    nav: { home: 'Home', projects: 'Projects', about: 'About', blog: 'Blog', links: 'Links' },
    actions: {
      viewProjects: 'View projects',
      viewAll: 'View all',
      readMore: 'Read more',
      getInTouch: 'Get in touch',
      sendEmail: 'Send an email',
      backHome: 'Back home',
      copy: 'Copy',
      copied: 'Copied',
    },
    home: {
      eyebrow: 'Hello, I am',
      introduction: 'A founder and web developer based in Tokyo.',
      featuredProjects: 'Featured projects',
      recentWriting: 'Recent writing',
      now: 'Now',
      board: {
        title: 'Departures',
        date: 'Date',
        flight: 'Flight',
        destination: 'Destination',
        status: 'Status',
        boarding: 'Boarding',
        departed: 'Departed',
        duration: 'Read time',
        language: 'Language',
      },
    },
    blog: {
      title: 'Notes on building useful things.',
      empty: 'No posts yet.',
      browseEnglish: 'Read posts in English',
      featured: 'Featured',
      sample: 'Sample',
      search: 'Search posts',
      searchPlaceholder: 'Title, summary, or topic',
      filters: 'Filter posts',
      topics: 'Topics',
      allTopics: 'All topics',
      resultCount: '{count} posts',
      noResults: 'No matching posts',
      tableOfContents: 'On this page',
      translations: 'Translations',
      previous: 'Previous post',
      next: 'Next post',
      updated: 'Updated',
    },
    projects: {
      title: 'Selected work and long-running ideas.',
      introduction: 'Projects and organisations I work on.',
      tags: 'Tags',
      active: 'Active',
      externalProject: 'Visit external project',
    },
    links: {
      title: 'Friends and neighbours on the web.',
      introduction: 'Sites run by friends, and projects worth a visit.',
      groups: { bffs: 'Best friends', friends: 'Friends & projects' },
      visit: 'Visit site',
      thisSite: 'This site',
      thisSiteIntroduction: 'Details for adding this site to your own links page.',
      siteName: 'Name',
      siteUrl: 'URL',
      avatar: 'Avatar',
      description: 'Description',
      guidelines: 'Exchange guidelines',
      guidelineItems: [
        'Original content of good quality.',
        'Updated regularly.',
        'No illegal, gambling, or adult content.',
      ],
      apply: 'Apply for a link',
      applyIntroduction: 'Send an email to {email} with the following:',
      applyItems: [
        'Your site URL',
        'Site title and description',
        'Your contact information',
      ],
      showYaml: 'Show YAML',
      emailMe: 'Email me',
      emailSubject: 'Link exchange',
    },
    about: {
      title: 'Founder, developer, and student in Tokyo.',
      description: 'Founder of JianyueLab, developer and translator, based in Tokyo.',
      work: 'Work experience',
      projects: 'Projects',
      education: 'Education',
      skills: 'Skills',
      certifications: 'Certifications',
      biography: 'Biography',
      business: 'Business',
      technical: 'Technical',
      languages: 'Languages',
      skillGroups: { programming: 'Programming', web: 'Web', native: 'Native apps', infrastructure: 'Infrastructure' },
      interests: 'Interests',
      skillsAndInterests: 'Skills & interests',
      onThisPage: 'On this page',
      present: 'Present',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you requested does not exist.',
      terminal: 'HTTP request for this page returning 404',
      unreachable: 'no route',
    },
    accessibility: {
      skipToContent: 'Skip to content',
      primaryNavigation: 'Primary navigation',
      languageSwitcher: 'Choose language',
      socialLinks: 'Social links',
      themeSwitcher: 'Switch colour theme',
      lightTheme: 'Use light theme',
      darkTheme: 'Use dark theme',
      translationUnavailable: 'Translation unavailable; view the blog in',
      breadcrumb: 'Breadcrumb',
    },
    footer: {
      copyright: 'All rights reserved.',
      poweredBy: { before: 'Proudly powered by', after: '' },
      connection: 'This page load: ',
      cached: 'served from cache',
    },
  },
  ja: {
    nav: { home: 'ホーム', projects: 'プロジェクト', about: 'プロフィール', blog: 'ブログ', links: 'リンク' },
    actions: {
      viewProjects: 'プロジェクトを見る',
      viewAll: 'すべて見る',
      readMore: '続きを読む',
      getInTouch: '問い合わせる',
      sendEmail: 'メールを送る',
      backHome: 'ホームに戻る',
      copy: 'コピー',
      copied: 'コピー済み',
    },
    home: {
      eyebrow: 'こんにちは、私は',
      introduction: '東京を拠点に活動する起業家・Web 開発者です。',
      featuredProjects: '注目のプロジェクト',
      recentWriting: '最近の執筆',
      now: 'いま',
      board: {
        title: '出発',
        date: '日付',
        flight: '便名',
        destination: '行先',
        status: '状況',
        boarding: '搭乗中',
        departed: '出発済',
        duration: '読了時間',
        language: '言語',
      },
    },
    blog: {
      title: '役に立つものをつくるための記録。',
      empty: 'まだ投稿はありません。',
      browseEnglish: '英語の記事を読む',
      featured: '注目の記事',
      sample: 'サンプル',
      search: '記事を検索',
      searchPlaceholder: 'タイトル、概要、トピックで検索',
      filters: '記事を絞り込む',
      topics: 'トピック',
      allTopics: 'すべて',
      resultCount: '{count}件の記事',
      noResults: '一致する記事はありません',
      tableOfContents: '目次',
      translations: '翻訳',
      previous: '前の記事',
      next: '次の記事',
      updated: '更新',
    },
    projects: {
      title: '取り組んできた仕事と、育て続けている構想。',
      introduction: '取り組んでいるプロジェクトと組織です。',
      tags: 'タグ',
      active: '活動中',
      externalProject: '外部のプロジェクトを見る',
    },
    links: {
      title: 'Web でつながる友人たち。',
      introduction: '友人のサイトと、訪れてほしいプロジェクトです。',
      groups: { bffs: '親友', friends: '友人とプロジェクト' },
      visit: 'サイトを開く',
      thisSite: 'このサイト',
      thisSiteIntroduction: '相互リンクに掲載いただく際の情報です。',
      siteName: 'サイト名',
      siteUrl: 'URL',
      avatar: 'アイコン',
      description: '説明',
      guidelines: '相互リンクの条件',
      guidelineItems: [
        '質の高いオリジナルコンテンツがあること。',
        '定期的に更新されていること。',
        '違法、ギャンブル、成人向けのコンテンツを含まないこと。',
      ],
      apply: '相互リンクの申請',
      applyIntroduction: '{email} まで次の内容をメールでお送りください。',
      applyItems: [
        'サイトの URL',
        'サイト名と説明',
        '連絡先',
      ],
      showYaml: 'YAML を表示',
      emailMe: 'メールを送る',
      emailSubject: '相互リンクの申請',
    },
    about: {
      title: '東京で学び、つくり、事業を育てています。',
      description: 'JianyueLab 創業者。東京を拠点に、開発と翻訳をしています。',
      work: '職歴',
      projects: 'プロジェクト',
      education: '学歴',
      skills: 'スキル',
      certifications: '資格',
      biography: 'プロフィール',
      business: 'ビジネス',
      technical: '技術',
      languages: '言語',
      skillGroups: { programming: 'プログラミング', web: 'Web', native: 'ネイティブアプリ', infrastructure: 'インフラ' },
      interests: '関心',
      skillsAndInterests: 'スキルと関心',
      onThisPage: 'このページ',
      present: '現在',
    },
    notFound: {
      title: 'ページが見つかりません',
      description: 'お探しのページは存在しません。',
      terminal: 'このページへの HTTP リクエストが 404 を返す様子',
      unreachable: 'ルートなし',
    },
    accessibility: {
      skipToContent: '本文へ移動',
      primaryNavigation: 'メインナビゲーション',
      languageSwitcher: '言語を選択',
      socialLinks: 'ソーシャルリンク',
      themeSwitcher: 'カラーテーマを切り替え',
      lightTheme: 'ライトテーマを使用',
      darkTheme: 'ダークテーマを使用',
      translationUnavailable: '翻訳はありません。次の言語のブログを表示:',
      breadcrumb: 'パンくずリスト',
    },
    footer: {
      copyright: '無断転載を禁じます。',
      poweredBy: { before: '', after: 'で運営しています' },
      connection: 'このページの読み込み：',
      cached: 'キャッシュから配信',
    },
  },
  zh: {
    nav: { home: '首页', projects: '项目', about: '关于', blog: '博客', links: '友链' },
    actions: {
      viewProjects: '查看项目',
      viewAll: '查看全部',
      readMore: '阅读更多',
      getInTouch: '联系我',
      sendEmail: '发送邮件',
      backHome: '返回首页',
      copy: '复制',
      copied: '已复制',
    },
    home: {
      eyebrow: '你好，我是',
      introduction: '一名常驻东京的创业者和 Web 开发者。',
      featuredProjects: '重点项目',
      recentWriting: '近期文章',
      now: '现在',
      board: {
        title: '出发',
        date: '日期',
        flight: '航班',
        destination: '目的地',
        status: '状态',
        boarding: '登机中',
        departed: '已起飞',
        duration: '阅读时长',
        language: '语言',
      },
    },
    blog: {
      title: '关于创造有用事物的笔记。',
      empty: '暂时没有文章。',
      browseEnglish: '阅读英文文章',
      featured: '精选文章',
      sample: '示例',
      search: '搜索文章',
      searchPlaceholder: '按标题、摘要或主题搜索',
      filters: '筛选文章',
      topics: '主题',
      allTopics: '全部',
      resultCount: '{count} 篇文章',
      noResults: '没有匹配的文章',
      tableOfContents: '本文目录',
      translations: '翻译',
      previous: '上一篇',
      next: '下一篇',
      updated: '更新于',
    },
    projects: {
      title: '持续投入的项目与长期构想。',
      introduction: '我正在参与的项目和组织。',
      tags: '标签',
      active: '进行中',
      externalProject: '访问外部项目',
    },
    links: {
      title: '网上的朋友与邻居。',
      introduction: '朋友们的网站，以及值得一看的项目。',
      groups: { bffs: '挚友', friends: '朋友与项目' },
      visit: '访问网站',
      thisSite: '本站信息',
      thisSiteIntroduction: '添加本站友链时可使用以下信息。',
      siteName: '名称',
      siteUrl: '网址',
      avatar: '头像',
      description: '简介',
      guidelines: '交换要求',
      guidelineItems: [
        '内容原创且有质量。',
        '保持定期更新。',
        '不含违法、赌博或成人内容。',
      ],
      apply: '申请友链',
      applyIntroduction: '请发送邮件至 {email}，并附上：',
      applyItems: [
        '网站地址',
        '网站名称和简介',
        '联系方式',
      ],
      showYaml: '显示 YAML',
      emailMe: '发送邮件',
      emailSubject: '友链申请',
    },
    about: {
      title: '在东京学习、创造并经营事业。',
      description: 'JianyueLab 创始人，开发者与译者，现居东京。',
      work: '工作经历',
      projects: '项目经历',
      education: '教育',
      skills: '技能',
      certifications: '认证',
      biography: '个人简介',
      business: '商业',
      technical: '技术',
      languages: '语言',
      skillGroups: { programming: '编程', web: 'Web', native: '原生应用', infrastructure: '基础设施' },
      interests: '兴趣',
      skillsAndInterests: '技能与兴趣',
      onThisPage: '本页目录',
      present: '至今',
    },
    notFound: {
      title: '页面未找到',
      description: '你访问的页面不存在。',
      terminal: '请求本页面时返回 404 的 HTTP 响应',
      unreachable: '无路由',
    },
    accessibility: {
      skipToContent: '跳到正文',
      primaryNavigation: '主导航',
      languageSwitcher: '选择语言',
      socialLinks: '社交链接',
      themeSwitcher: '切换颜色主题',
      lightTheme: '使用浅色主题',
      darkTheme: '使用深色主题',
      translationUnavailable: '暂无翻译；查看此语言的博客：',
      breadcrumb: '面包屑导航',
    },
    footer: {
      copyright: '版权所有。',
      poweredBy: { before: '由', after: '强力驱动' },
      connection: '本次页面加载：',
      cached: '来自缓存',
    },
  },
};

export function getUiCopy(locale: Locale): UiCopy {
  return uiCopy[locale];
}
