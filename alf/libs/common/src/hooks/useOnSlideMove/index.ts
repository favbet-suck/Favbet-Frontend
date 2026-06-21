import {
  type Dispatch,
  MouseEvent,
  type SetStateAction,
  useCallback,
  useState
} from 'react';
import { isFunction } from 'lodash-es';
import { IS_PRERENDER } from '@namespace/helpers';

type UseOnSlideMoveResult = {
  isMove: boolean;
  setIsMove: Dispatch<SetStateAction<boolean>>;
  handleClickOnMove: (
    event: MouseEvent<HTMLElement>,
    callback?: () => void
  ) => void;
};

export const useOnSlideMove = (): UseOnSlideMoveResult => {
  const [isMove, setIsMove] = useState(false);

  const handleClickOnMove = useCallback(
    (event: MouseEvent<HTMLElement>, callback?: () => void) => {
      if (isMove && !IS_PRERENDER) {
        event.preventDefault();
        event.stopPropagation();
      } else if (isFunction(callback)) {
        callback();
      }
    },
    [isMove]
  );
  return { isMove, setIsMove, handleClickOnMove };
};
