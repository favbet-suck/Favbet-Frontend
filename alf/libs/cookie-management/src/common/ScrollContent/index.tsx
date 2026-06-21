import { forwardRef, UIEvent } from 'react';
import { CookieTypes } from '../../types';
import { InfoContent } from '../InfoContent';
import { CookieTypeItem } from './components/CookieTypeItem';

import styles from './index.module.css';

type ScrollContentProps = {
  cookieTypes: CookieTypes;
  customizeCookie: boolean;
  selectionCookies: string[];
  clickOnList: () => void;
  onScrollHandler: (event: UIEvent<HTMLElement>) => void;
  setSelectionCookies: (type: string) => void;
};

export const ScrollContent = forwardRef<HTMLDivElement, ScrollContentProps>(
  (
    {
      cookieTypes,
      customizeCookie,
      selectionCookies,
      clickOnList,
      onScrollHandler,
      setSelectionCookies
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={styles.blocksWrapper}
        onScroll={onScrollHandler}
        key={customizeCookie ? 'customizeCookie' : 'infoContent'}
        data-testid="scroll-content"
      >
        {customizeCookie ? (
          <>
            {(cookieTypes ? Object.values(cookieTypes) : []).map(
              ({ type, title, description, cookies }) => (
                <CookieTypeItem
                  key={type}
                  type={type}
                  title={title}
                  cookies={cookies}
                  description={description}
                  selectionCookies={selectionCookies}
                  clickOnList={clickOnList}
                  setSelectionCookies={setSelectionCookies}
                />
              )
            )}
          </>
        ) : (
          <InfoContent />
        )}
      </div>
    );
  }
);
