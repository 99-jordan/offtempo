import type { PerspectiveArticle } from "@/data/perspectives";

export function articleFullTitle(article: PerspectiveArticle): string {
  return article.titleSecondary
    ? `${article.title} ${article.titleSecondary}`
    : article.title;
}
