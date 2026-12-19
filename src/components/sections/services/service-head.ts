import type { ServiceContent } from "./ServicePage";

export function serviceHead(page: ServiceContent) {
  return {
    meta: [
      { title: page.title + " | NetForChoice" },
      { name: "description", content: page.intro },
      { name: "robots", content: "noindex" },
    ],
  };
}
