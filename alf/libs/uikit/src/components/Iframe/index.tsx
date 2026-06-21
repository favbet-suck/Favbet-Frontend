import { FC, ForwardedRef } from 'react';
import { clsx } from 'clsx';
import { IS_PRERENDER } from '@namespace/helpers';

import styles from './index.module.css';

export interface IframeProps {
  src?: string;
  className?: string;
  title?: string;
  content?: string;
  frameRef?: ForwardedRef<HTMLIFrameElement>;
  [key: string]: unknown;
}

export const Iframe: FC<IframeProps> = ({
  src,
  className = '',
  title = '',
  content,
  frameRef,
  ...rest
}) => {
  if (IS_PRERENDER) {
    return null;
  }

  return (
    <iframe
      src={src}
      className={clsx(styles.iframe, className)}
      title={title}
      srcDoc={content}
      {...rest}
      ref={frameRef}
    />
  );
};
