export type Category = {
  slug: string;
  title: string;
};

export type Tag = {
  slug: string;
  title: string;
};

export type Image = {
  image: string;
  imageDark: string;
};

export type PageItemType =
  | 'title'
  | 'publishingDate'
  | 'shortDescription'
  | 'image'
  | 'translationKey'
  | 'htmlSnippet';

export type PageItem = {
  item: PageItemType;
  value: string | Image;
};

export type Article = {
  slug: string;
  category: Category;
  tags: Tag[];
  pageItems: PageItem[];
};

export type ArticleListItem = Omit<Article, 'pageItems'> & {
  title: string;
  publishingDate: string;
  shortDescription: string;
  image: string;
};

export type ArticlesState = {
  isCategoriesLoading: boolean;
  isArticlesLoading: boolean;
  isArticleLoading: boolean;
  isArticleDetailsPage: boolean;
  categoryId: string | null;
  article: Article | null;
  categories: Category[] | null;
  articles: ArticleListItem[] | null;
  totalArticles: number;
};
