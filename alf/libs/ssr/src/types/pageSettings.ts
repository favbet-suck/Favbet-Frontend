export interface HtmlSnippetConfig {
  id: string;
}

interface Slide {
  snippetId?: string;
}

export interface SegmentedHtmlSnippetConfig {
  slides: Slide[];
}

interface RegisterStepConfig {
  snippetId?: string;
}

interface RegisterStep {
  config?: RegisterStepConfig;
}

export interface RegisterConfig {
  steps: RegisterStep[];
}

type ComponentConfig =
  | HtmlSnippetConfig
  | SegmentedHtmlSnippetConfig
  | RegisterConfig;

interface Component {
  type: string;
  config: ComponentConfig;
}

export interface ComponentsMap {
  [key: string]: Component;
}

export interface PageSettings {
  components?: ComponentsMap;
}
