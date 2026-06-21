import {
  ComponentsMap,
  HtmlSnippetConfig,
  PageSettings,
  RegisterConfig,
  SegmentedHtmlSnippetConfig
} from '../../../../../../../../types/pageSettings';
import { SnippetsIds } from '../../../../../../../../types/types';

export const getSnippetsIdsFromPageSettings = (
  pageSettings: PageSettings = {}
): SnippetsIds => {
  const components: ComponentsMap = pageSettings.components || {};
  return Object.values(components).reduce<string[]>((acc, { type, config }) => {
    if (type === 'html-snippet') {
      const snippetConfig = config as HtmlSnippetConfig;
      return snippetConfig.id ? [...acc, snippetConfig.id] : acc;
    }

    if (type === 'segmented-html-snippet' || type === 'banner') {
      const segmentedConfig = config as SegmentedHtmlSnippetConfig;
      const slidesSnippetsIds = segmentedConfig.slides.reduce<string[]>(
        (slidesSnippetsIdsAcc, { snippetId }) =>
          snippetId
            ? [...slidesSnippetsIdsAcc, snippetId]
            : slidesSnippetsIdsAcc,
        []
      );
      return [...acc, ...slidesSnippetsIds];
    }

    if (type === 'register') {
      const registerConfig = config as RegisterConfig;
      const componentSnippetsIds = registerConfig.steps.reduce<string[]>(
        (componentSnippetsIdsAcc, { config: stepConfig }) =>
          stepConfig?.snippetId
            ? [...componentSnippetsIdsAcc, stepConfig.snippetId]
            : componentSnippetsIdsAcc,
        []
      );
      return [...acc, ...componentSnippetsIds];
    }

    return acc;
  }, []);
};
