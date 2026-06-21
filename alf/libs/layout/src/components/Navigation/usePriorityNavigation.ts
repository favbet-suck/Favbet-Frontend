import { RefObject, useEffect, useState } from 'react';
import { useResizeObserver } from '@namespace/device';

type CSSStyleRecord = Record<string, string>;

/* eslint-disable guard-for-in, no-restricted-syntax */
const styleSwap = (
  el: HTMLElement,
  props: CSSStyleRecord,
  cb: (el: HTMLElement) => number
): number => {
  const old: CSSStyleRecord = {};
  const { style } = el;

  for (const name in props) {
    const currentValue = style.getPropertyValue(name) || '';
    old[name] = currentValue;
    style.setProperty(name, props[name]);
  }

  const result = cb(el);

  for (const name in props) {
    const oldValue = old[name];
    if (oldValue) {
      style.setProperty(name, oldValue);
    } else {
      style.removeProperty(name);
    }
  }

  return result;
};
/* eslint-enable guard-for-in, no-restricted-syntax */

const cssShow: CSSStyleRecord = {
  position: 'absolute',
  visibility: 'hidden',
  display: 'block'
};

const getElWidthUnsafe = (el: HTMLElement): number =>
  el.getBoundingClientRect().width +
  parseInt(window.getComputedStyle(el)?.marginLeft || '0', 10);

const getElWidth = (el: HTMLElement): number => {
  const { display } = getComputedStyle(el);

  // calculate width of hidden item(s)
  if (display === 'none') {
    return styleSwap(el, cssShow, getElWidthUnsafe);
  }

  return getElWidthUnsafe(el);
};

type ElementRef = RefObject<HTMLElement | null>;

const getPriorityItemCount = (
  navRef: ElementRef,
  moreRef: ElementRef,
  outerWidth: number,
  additionalRef: ElementRef,
  minimumNumberInNav = 2
): number => {
  if (!navRef.current || !moreRef.current || !additionalRef.current) {
    return minimumNumberInNav;
  }

  const navChildren = Array.from(navRef.current.children) as HTMLElement[];
  const additionalChildren = Array.from(
    additionalRef.current.children
  ) as HTMLElement[];

  const itemNavWidths = navChildren.map(getElWidth);
  const itemAddWidths = additionalChildren.map(getElWidth);
  const itemWidths = [...itemNavWidths, ...itemAddWidths];
  const sum = itemWidths.reduce((acc, item) => acc + item, 0);

  // all elements fit without 'more' button
  if (outerWidth >= sum || outerWidth === 0) {
    return Math.max(itemWidths.length, minimumNumberInNav);
  }

  // find how many elements fit with 'more' button
  let width = getElWidth(moreRef.current) + getElWidth(additionalRef.current);
  let i = 0;

  while (width < outerWidth && i < itemNavWidths.length) {
    width += itemNavWidths[i];
    ++i;
  }

  return Math.max(i - 1, minimumNumberInNav);
};

type UsePriorityNavigationParams = {
  navRef: ElementRef;
  outerRef: ElementRef;
  moreRef: ElementRef;
  additionalRef: ElementRef;
  itemCount?: number;
};

type UsePriorityNavigationReturn = {
  priorityCount: number;
};

export const usePriorityNavigation = ({
  navRef,
  outerRef,
  moreRef,
  additionalRef,
  itemCount = 0
}: UsePriorityNavigationParams): UsePriorityNavigationReturn => {
  const [priorityCount, setPriorityCount] = useState<number>(itemCount);
  const [outerWidth] = useResizeObserver(outerRef);

  useEffect(() => {
    const newItemCount = getPriorityItemCount(
      navRef,
      moreRef,
      outerWidth,
      additionalRef
    );

    if (newItemCount !== priorityCount) {
      setPriorityCount(newItemCount);
    }
  }, [moreRef, additionalRef, navRef, outerWidth, priorityCount]);

  return { priorityCount };
};
