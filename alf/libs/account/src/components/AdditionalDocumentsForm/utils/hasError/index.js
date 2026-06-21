import { find, some } from 'lodash-es';

const hasError = (data) =>
  some(data, (value) => find(value, (v) => v === true));

export default hasError;
