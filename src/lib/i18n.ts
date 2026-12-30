export type Lang = "en" | "ja";

export const toLang = (param?: string): Lang => (param === "ja" ? "ja" : "en");

export const langPaths = () => [
  { params: { lang: undefined } },
  { params: { lang: "ja" } },
];

/** Prefixes a site path for the given language: "/projects" -> "/ja/projects". */
export const localPath = (path: string, lang: Lang) =>
  lang === "ja" ? `/ja${path === "/" ? "" : path}` : path;

/** Strips the language prefix and trailing slash: "/ja/projects/" -> "/projects". */
export const basePath = (pathname: string) =>
  pathname.replace(/^\/ja(?=\/|$)/, "").replace(/\/$/, "") || "/";

export const ui = {
  en: {
    metaDescription:
      "Jose Jonathan Tano, computer science graduate and web developer",
    skip: "Skip to content",
    navLabel: "Main",
    theme: "Switch between light and dark",
    greetings: ["Hello", "你好", "おはよう", "Halo"],
    greetingEnd: ", I'm",
    name: "Jose",
    intro: "I build web apps, and now and then a game",
    projects: "Projects",
    cv: "CV",
    portraitAlt: "Jose standing under red maple trees in autumn",
    projectsTitle: "My projects",
    view: "View",
    type: "Type",
    stack: "Built with",
    links: "Links",
    repo: "Repository",
    demo: "Demo",
    docs: "Docs",
    allProjects: "All projects",
    screenshot: "screenshot",
    close: "Close",
    previous: "Previous image",
    next: "Next image",
    nextProject: "Next project",
    aboutTitle: "About me",
    techTitle: "Tech stack",
    achievements: "Achievements",
    experience: "Experience",
    contact: "Get in touch",
    galleryTitle: "Gallery",
    galleryIntro: "Pick a place on the map to see the photos I took there",
    galleryEmpty: "The first photos are on their way",
    mapBack: "Back to the map",
    photo: "photo",
  },
  ja: {
    metaDescription:
      "Jose Jonathan Tano。コンピュータサイエンス専攻卒のWeb開発者です。",
    skip: "本文へ移動",
    navLabel: "メイン",
    theme: "ライトとダークを切り替え",
    greetings: ["こんにちは", "你好", "Hello", "Halo"],
    greetingEnd: "、",
    name: "Joseです",
    intro: "Webアプリを中心に、ときどきゲームも作っています",
    projects: "制作物を見る",
    cv: "履歴書（英語）",
    portraitAlt: "秋の紅葉の下に立つJose",
    projectsTitle: "制作物",
    view: "見る",
    type: "種類",
    stack: "使用技術",
    links: "リンク",
    repo: "リポジトリ",
    demo: "デモ",
    docs: "資料",
    allProjects: "制作物一覧",
    screenshot: "のスクリーンショット",
    close: "閉じる",
    previous: "前の画像",
    next: "次の画像",
    nextProject: "次の制作物",
    aboutTitle: "プロフィール",
    techTitle: "技術スタック",
    achievements: "受賞・実績",
    experience: "経歴",
    contact: "お気軽にご連絡ください",
    galleryTitle: "ギャラリー",
    galleryIntro: "地図から場所を選ぶと、そこで撮った写真が見られます",
    galleryEmpty: "写真は近日公開予定です",
    mapBack: "地図に戻る",
    photo: "の写真",
  },
} as const;
