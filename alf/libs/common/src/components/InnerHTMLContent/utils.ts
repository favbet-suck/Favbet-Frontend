import { getIsExternalUrl } from '@namespace/helpers';
import { LINK_TYPE_RAW } from '../../constants';

const isAnchorElement = (
  element: HTMLElement | Element
): element is HTMLAnchorElement => {
  return element.tagName === 'A';
};

export const getALinkFromTarget = (
  el: HTMLElement | Element,
  container: Element
): HTMLAnchorElement | null => {
  if (isAnchorElement(el)) {
    return el;
  }

  const parent = el.parentElement;
  if (parent === container || !parent || !container.contains(el)) {
    return null;
  }

  return getALinkFromTarget(parent, container);
};

export const getInternalLinkHref = (
  a: HTMLAnchorElement | null
): string | null => {
  // do not handle links with 'data-link-type=raw' attribute set
  if (!a || a.dataset.linkType === LINK_TYPE_RAW) {
    return null;
  }

  // Opt-out of handling for explicit target pointing to non-current document
  const target = a.getAttribute('target');
  if (target != null && ['_blank', '_parent', '_top'].includes(target)) {
    return null;
  }

  const href = a.getAttribute('href');
  if (!href || getIsExternalUrl(href)) {
    return null;
  }

  return href;
};
