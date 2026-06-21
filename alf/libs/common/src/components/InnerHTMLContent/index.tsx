import {
  type HTMLAttributes,
  memo,
  type ReactElement,
  useMemo,
  useRef
} from 'react';
import clsx from 'clsx';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useThemesStore } from '@namespace/themes';
import { Loader } from '../../common/Loader';
import { useInternalLinkNavigation } from './useInternalLinkNavigation';
import { usePrepareContent } from './usePrepareContent';

import styles from './index.module.css';

// from https://github.com/christo-pr/dangerously-set-html-content/blob/master/src/index.js

type InnerHtmlContentProps = {
  html: string;
  snippetId?: string;
  'data-role'?: string;
  isSnippetLoading?: boolean;
  isSnippetLoaded?: boolean;
} & Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'dangerouslySetInnerHTML'
>;

const InnerHtmlContentBase = ({
  html,
  className,
  snippetId,
  'data-role': dataRole,
  isSnippetLoading,
  isSnippetLoaded,
  ...rest
}: InnerHtmlContentProps): ReactElement | null => {
  const { colorScheme } = useThemesStore();
  const { activeTheme, activeColorScheme } = colorScheme;
  const divRef = useRef<HTMLDivElement>(null);
  const { realPageType } = useDeviceStore();
  const { isSnippetShadowRootEnabled = false } = useOtherSettings();
  const { isSnippetAssetsLoading } = usePrepareContent(divRef, html);
  const isLoading =
    snippetId?.endsWith('_with-loader') &&
    (isSnippetAssetsLoading || isSnippetLoading);

  useInternalLinkNavigation(divRef);

  // Memoize { __html } to keep a stable reference and avoid unnecessary re-renders
  const htmlObject = useMemo(() => ({ __html: html }), [html]);

  if (!html && isSnippetLoaded) {
    return null;
  }

  return (
    <div
      className={clsx(
        'snippet',
        className,
        isSnippetShadowRootEnabled &&
          clsx(activeTheme, activeColorScheme, realPageType)
      )}
    >
      {isLoading ? (
        <div className={styles.overlay}>
          <Loader />
        </div>
      ) : null}
      <div
        data-role={dataRole && dataRole}
        ref={divRef}
        className={clsx({
          [styles.hidden]: isLoading
        })}
        dangerouslySetInnerHTML={htmlObject}
        {...rest}
      />
    </div>
  );
};

export const InnerHtmlContent = memo(InnerHtmlContentBase);
