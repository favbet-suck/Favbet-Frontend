import { ReactElement, useState } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { IS_PRERENDER } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';
import { useSnippetById } from '@namespace/snippets/src/hooks/useSnippetById';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

type CollapsedSeoSnippetProps = {
  snippetId: string;
  className?: string;
  onLoaded?: () => void;
  replaceMap?: Record<string, string>;
};

export const CollapsedSeoSnippet = ({
  snippetId,
  className,
  onLoaded,
  replaceMap
}: CollapsedSeoSnippetProps): ReactElement | null => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const snippet = useSnippetById({ snippetId, replaceMap });

  const isBot = IS_PRERENDER;

  const onToggleExpanded = () => {
    setIsExpanded((prev) => !prev);
  };

  if (isLoggedIn || !snippet) {
    return null;
  }

  return (
    <Box className={clsx(styles.seoSnippet, className)}>
      <Box
        className={clsx(styles.wrapper, {
          [styles.expanded]: isExpanded || isBot
        })}
      >
        <HTMLSnippet
          snippetId={snippetId}
          onLoaded={onLoaded}
          className={styles.content}
          classNameForShadowRoot={styles.content}
          replaceMap={replaceMap}
        />
      </Box>
      {!isBot && (
        <Box
          className={clsx(styles.fader, {
            [styles.disabled]: isExpanded
          })}
        >
          <Button actionType="color6" onClick={onToggleExpanded}>
            {t(
              isExpanded
                ? 'web.seoBlock.button.expanded'
                : 'web.seoBlock.button.collapsed'
            )}
          </Button>
        </Box>
      )}
    </Box>
  );
};
