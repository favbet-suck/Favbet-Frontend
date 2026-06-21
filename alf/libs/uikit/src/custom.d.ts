// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
declare module '*.svg' {
  import * as React from 'react';

  const content: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  // @ts-expect-error TS is unable to properly type imported SVG files
  export default content;
}

interface Window {
  IS_SSR: boolean;
}
