import { HTMLSnippet } from '@namespace/snippets';

import styles from './index.module.css';

const TermsLink = ({ snippetId }) => {
  return (
    snippetId && (
      <HTMLSnippet className={styles.snippetWrapper} snippetId={snippetId} />
    )
  );
};

export default TermsLink;
