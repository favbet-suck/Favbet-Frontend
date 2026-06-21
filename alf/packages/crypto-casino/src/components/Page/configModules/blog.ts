import blog from '../pages/blog.json';
import blogArticleDetails from '../pages/blog-article-details.json';

export default {
  '/blog': blog,
  '/blog/:articleId': blogArticleDetails
};
