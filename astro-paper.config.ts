import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://blog.ymdr.top/",
    title: "YMDR",
    description: "一个喜欢二次元，普普通通的牛马的博客。",
    author: "Ymdr",
    profile: "https://ymdr.top",
    ogImage: "NoWork.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
    googleVerification: "tn4JzQ5i4PmxgXcaOtKGt4ko1tFJWPphVFu1Nv6AqLg",
  },
  posts: {
    perPage: 5,
    perIndex: 3,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
//      url: "https://github.com/asdwrg/astro-blog/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github",   url: "https://github.com/asdwrg" },
    { name: "x",        url: "https://x.com/wasdef" },
    { name: "mail",     url: "mailto:admin@ymdr.top" },
    {name: "Telegram",  url: "https://t.me/ymdr_C"},
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});