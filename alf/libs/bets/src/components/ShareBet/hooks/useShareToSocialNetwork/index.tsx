import { useEffect, useRef, useState } from 'react';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { createAndOpenUrl, getCouponUrl } from '../../utils';

type UseShareToSocialNetworkProps = {
  onCloseMenu: () => void;
  logAttributes: Record<string, string | number>;
};

export const useShareToSocialNetwork = ({
  onCloseMenu,
  logAttributes
}: UseShareToSocialNetworkProps) => {
  const couponRef = useRef<HTMLDivElement>(null);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);
  const logAmplitude = useLogAmplitude();

  useEffect(() => {
    if (selectedLink) {
      (async () => {
        const couponUrl = await getCouponUrl(couponRef.current);

        logAction(LOG_ACTIONS.SHARE_BET, {
          message: 'Share bet'
        });
        logAmplitude({
          actionName: LOG_ACTIONS.SHARE_BET_CLICK,
          attributes: logAttributes
        });

        if (selectedLink === 'navigator') {
          if (!navigator.canShare()) {
            // eslint-disable-next-line no-console
            console.log(
              'navigator.share() is supported: ',
              'share' in navigator
            );
          }

          navigator
            .share({
              url: couponUrl
            })
            .catch((error) => {
              // eslint-disable-next-line no-console
              console.log('Internal navigator error', error);
            });
        } else {
          logAction(LOG_ACTIONS.SHARE_BET_OPEN_LINK, {
            message: 'Open share a bet link'
          });
          createAndOpenUrl(`${selectedLink}${couponUrl}`);
        }

        setSelectedLink(null);
        onCloseMenu();
      })();
    }
  }, [selectedLink, logAmplitude, logAttributes, onCloseMenu]);

  return {
    couponRef,
    selectedLink,
    setSelectedLink
  };
};
