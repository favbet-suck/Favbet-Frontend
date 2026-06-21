type LoadGamesArgs = {
  offset?: number;
  limit: number;
  id?: string[];
  launchId?: (string | number)[];
  isInitialCall?: boolean;
  dontUseGamesStorage?: boolean;
};
export type LoadGamesPagination = ({
  offset,
  limit,
  id,
  launchId,
  isInitialCall,
  dontUseGamesStorage
}: LoadGamesArgs) => Promise<void>;

export type HandlePageChange = (newPage: number) => Promise<void>;

export type CustomCategoryGamesIds = (string | number)[];
