import blog from '../pages/blog.json';
import blogArticleDetails from '../pages/blog-article-details.json';

export default {
  '/blog2': blog,
  '/blog2/:articleId': blogArticleDetails
};
