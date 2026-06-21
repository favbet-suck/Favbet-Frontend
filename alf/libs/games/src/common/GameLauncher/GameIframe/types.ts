import { IframeHTMLAttributes } from 'react';

export interface IGameIframeProps
  extends Omit<IframeHTMLAttributes<HTMLIFrameElement>, 'content'> {
  className?: string;
  content?: string | null;
  title?: string;
}
