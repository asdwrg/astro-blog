import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "文章",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇文章:",
    sharePostOn: "在 {{platform}} 上分享这篇文章",
    sharePostViaEmail: "通过邮件分享这篇文章",
    tagLabel: "标签",
    backToTop: "返回顶部",
    tableOfContents: "目录",
    goBack: "返回",
    editPage: "编辑页面",
    previousPost: "上一篇文章",
    nextPost: "下一篇文章",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "页面",
  },
  home: {
    socialLinks: "社媒链接",
    featured: "精选文章",
    recentPosts: "最近文章",
    allPosts: "所有文章",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "所有带有此标签的文章",

    tagsTitle: "标签",
    tagsDesc: "所有在文章中使用的标签。",

    postsTitle: "文章",
    postsDesc: "所有我发布的文章。",

    archivesTitle: "归档",
    archivesDesc: "所有我归档的文章。",

    searchTitle: "搜索",
    searchDesc: "搜索任何文章 ...",
  },
  a11y: {
    skipToContent: "跳到内容",
    skipTableOfContents: "跳过目录",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换主题",
    searchPlaceholder: "搜索文章...",
    noResults: "未找到结果",
    goToPreviousPage: "转到上一页",
    goToNextPage: "转到下一页",
  },
  notFound: {
    title: "404 Not Found",
    message: "页面未找到",
    goHome: "返回首页",
  },
} satisfies UIStrings;
