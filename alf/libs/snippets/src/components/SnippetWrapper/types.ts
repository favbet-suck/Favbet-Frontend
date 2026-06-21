type Nullable<T> = T | null;

type Config = {
  title?: string;
  id: string;
};

export type SnippetWrapperProps = {
  id: string;
  isFooter?: boolean;
  isCustomFooter?: boolean;
  config?: Record<string, never> | Nullable<Config>;
};
