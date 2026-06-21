import { PAGINATION_TYPE } from '../../constants';
import ButtonLoader from './ButtonLoader';
import InfiniteLoader from './InfiniteLoader';

const componentsMap = {
  [PAGINATION_TYPE.INFINITE]: InfiniteLoader,
  [PAGINATION_TYPE.SHOW_MORE]: ButtonLoader
};

const Pagination = ({ paginationType, ...rest }) =>
  componentsMap[paginationType] ? componentsMap[paginationType](rest) : null;

export default Pagination;
