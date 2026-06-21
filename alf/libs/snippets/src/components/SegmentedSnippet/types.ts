type Nullable<T> = T | null;

export type Slide = {
  id: string;
  snippetId?: string;
  userSegments?: string[];
  title?: string;
};

type Config = {
  [key: string]: {
    slides: Slide[];
  };
};

export type SegmentedSnippetProps = {
  id: string;
  config?: Nullable<Config>;
};
