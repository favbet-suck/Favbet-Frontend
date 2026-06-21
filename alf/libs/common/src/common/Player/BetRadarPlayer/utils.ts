import { LoadResourceAttributes } from './types';

export const loadResource = (
  { tagName = 'script', ...attrs }: LoadResourceAttributes,
  onLoad?: () => void
) => {
  let el = document.querySelector(`#${attrs.id}`);

  if (el) {
    onLoad?.();
    return;
  }

  el = document.createElement(tagName);
  Object.assign(el, attrs);

  if (onLoad) {
    const handleLoad = () => {
      onLoad();
      el.removeEventListener('load', handleLoad);
    };
    el.addEventListener('load', handleLoad);
  }

  document.head.appendChild(el);
};
