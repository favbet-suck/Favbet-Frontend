import { scrollTo } from '../scrollTo';

export const scrollToElement = (
  el?: HTMLElement | Element,
  behavior: ScrollBehavior = 'smooth',
  padding: number = 10,
  timeout?: number
) => {
  if (el && el instanceof Element) {
    const headerHeight = getComputedStyle(document.documentElement)
      .getPropertyValue('--header-height')
      .trim();

    const headerOffset = parseInt(headerHeight, 10);

    const yOffset = -headerOffset - padding;
    const top = el.getBoundingClientRect().top + window.scrollY + yOffset;

    scrollTo({ top, behavior, timeout });
  }
};
