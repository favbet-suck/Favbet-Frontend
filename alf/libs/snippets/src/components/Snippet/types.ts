export type SnippetProps = {
  snippetId: string;
  onLoaded?: (loaded: boolean) => void;
  transform?: (html: string) => string;
  className?: string;
  classNameForShadowRoot?: string;
  replaceMap?: Record<string, string>;
};

export type SnippetActions = {
  GET_SNIPPET: (snippetId: string) => void;
};
