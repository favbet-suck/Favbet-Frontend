export type SnippetsResponse = {
  [key: string]: { [lang: string]: string } | undefined;
};

export type SnippetsState = {
  snippets: SnippetsResponse;
  newSnippetIds: string[];
  fallbackSnippets: SnippetsResponse;
};

export type ExtractSnippetsProps = {
  snippetIds: string[];
  data?: SnippetsResponse;
  fallback?: SnippetsResponse;
  language: string;
};
