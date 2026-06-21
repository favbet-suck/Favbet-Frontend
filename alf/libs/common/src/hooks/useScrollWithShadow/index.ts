import { RefObject, UIEvent, useCallback, useEffect, useState } from 'react';

interface ScrollShadow {
  shadowTop: boolean;
  shadowBottom: boolean;
  onScrollHandler: (event: UIEvent<HTMLElement>) => void;
  clickOnList: () => void;
}

export const useScrollWithShadow = (
  ref: RefObject<HTMLElement | null>
): ScrollShadow => {
  const [scrollTop, setScrollTop] = useState(0);
  const [scrollHeight, setScrollHeight] = useState(0);
  const [clientHeight, setClientHeight] = useState(0);

  const {
    scrollTop: scrollTopEl = 0,
    scrollHeight: scrollHeightEl = 0,
    clientHeight: clientHeightEl = 0
  } = ref?.current || {};

  const onScrollHandler = (event: UIEvent<HTMLElement>) => {
    setScrollTop(event.currentTarget.scrollTop);
    setScrollHeight(event.currentTarget.scrollHeight);
    setClientHeight(event.currentTarget.clientHeight);
  };

  const getBoxShadow = (): { shadowTop: boolean; shadowBottom: boolean } => {
    const isBottom = clientHeight === scrollHeight - scrollTop - 0.5;
    const isTop = scrollTop === 0 && clientHeight < scrollHeight;
    const isBetween =
      scrollTop > 0 && clientHeight < scrollHeight - scrollTop - 0.5;

    let shadowTop = false;
    let shadowBottom = false;
    if (isTop) {
      shadowBottom = true;
    } else if (isBetween) {
      shadowBottom = true;
      shadowTop = true;
    } else if (isBottom) {
      shadowTop = true;
    }
    return { shadowTop, shadowBottom };
  };

  useEffect(() => {
    setScrollTop(scrollTopEl);
    setScrollHeight(scrollHeightEl);
    setClientHeight(clientHeightEl);
    getBoxShadow();
  }, [
    setScrollTop,
    setScrollHeight,
    setClientHeight,
    scrollTopEl,
    scrollHeightEl,
    clientHeightEl
  ]);

  const clickOnList = useCallback(() => {
    setTimeout(() => setScrollHeight(ref?.current?.scrollHeight || 0), 1);
  }, [setScrollHeight, ref]);

  return {
    ...getBoxShadow(),
    onScrollHandler,
    clickOnList
  };
};
