import { BlogLobbyArticlesCategories } from '../BlogLobbyArticlesCategories';
import { BlogLobbyArticlesList } from '../BlogLobbyArticlesList';
import { BlogLobbyFeaturedArticle } from '../BlogLobbyFeaturedArticle';
import { BlogPageTitle } from '../BlogPageTitle';

export const BlogLobby = () => {
  return (
    <>
      <BlogPageTitle />
      <BlogLobbyFeaturedArticle />
      <BlogLobbyArticlesCategories />
      <BlogLobbyArticlesList />
    </>
  );
};
