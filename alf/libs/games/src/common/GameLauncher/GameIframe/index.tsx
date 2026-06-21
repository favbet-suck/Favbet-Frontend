import { forwardRef } from 'react';
import { IGameIframeProps } from './types';

import styles from './index.module.css';

const GameIframe = forwardRef<HTMLIFrameElement, IGameIframeProps>(
  ({ className = '', content, title, ...props }, ref) => (
    <iframe
      key={props.src}
      data-role="game-iframe"
      {...props}
      {...(content ? { srcDoc: content } : {})}
      className={`${styles.iframe} ${className}`}
      title={title}
      ref={ref}
    />
  )
);

export default GameIframe;
