import { FC, useCallback, useState } from 'react';
import root from 'react-shadow';
import { identity } from 'ramda';
import { useOtherSettings } from '@namespace/cms';
import { InnerHtmlContent } from '@namespace/common';
import { useSnippetById } from '../../hooks/useSnippetById';
import { brandTransform } from '../../utils/brandTransform';
import { SnippetProps } from './types';

const Snippet: FC<SnippetProps> = ({
  snippetId,
  onLoaded = () => {},
  transform = identity,
  className = '',
  classNameForShadowRoot = '',
  replaceMap
}) => {
  const { isSnippetShadowRootEnabled = false, brandSnippetsReplacers = {} } =
    useOtherSettings();
  const [isSnippetLoading, setIsSnippetLoading] = useState(true);
  const [isSnippetLoaded, setIsSnippetLoaded] = useState(false);

  const onSnippetLoaded = useCallback(
    (loaded: boolean) => {
      setIsSnippetLoading(false);
      setIsSnippetLoaded(true);
      onLoaded(loaded);
    },
    [onLoaded]
  );

  const html = useSnippetById({
    snippetId,
    onLoaded: onSnippetLoaded,
    replaceMap
  });

  const htmlString = html
    ? brandTransform(transform(html), brandSnippetsReplacers)
    : null;

  if (isSnippetShadowRootEnabled) {
    return (
      <root.div data-role={`snippet-${snippetId}`} className={className}>
        <InnerHtmlContent
          className={classNameForShadowRoot}
          html={htmlString}
          snippetId={snippetId}
          isSnippetLoading={isSnippetLoading}
          isSnippetLoaded={isSnippetLoaded}
        />
      </root.div>
    );
  }

  return (
    <InnerHtmlContent
      className={className}
      html={htmlString}
      snippetId={snippetId}
      isSnippetLoading={isSnippetLoading}
      isSnippetLoaded={isSnippetLoaded}
    />
  );
};

export default Snippet;
