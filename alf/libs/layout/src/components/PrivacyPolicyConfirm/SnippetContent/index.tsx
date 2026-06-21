import { HTMLSnippet } from '@namespace/snippets';

import styles from './index.module.css';

type SnippetContentProps = {
  privacyPolicyId: string;
  privacyPolicyBannerTitle: string;
  isShowContent?: boolean;
};

const SnippetContent = ({
  privacyPolicyId,
  privacyPolicyBannerTitle,
  isShowContent = true
}: SnippetContentProps) => (
  <>
    {privacyPolicyBannerTitle && (
      <HTMLSnippet
        className={styles.snippetContent}
        snippetId={privacyPolicyBannerTitle}
      />
    )}

    {isShowContent && (
      <HTMLSnippet
        className={styles.snippetContent}
        snippetId={privacyPolicyId}
      />
    )}
  </>
);

export default SnippetContent;
