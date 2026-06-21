import { useEffect, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { appInIframe, usePrevious } from '@namespace/helpers';
import { useMatchPath } from '@namespace/router';
import {
  IS_WIDGET,
  POST_MESSAGE_TYPES,
  usePostMessage,
  useWidgetStore
} from '@namespace/widget';
import { useBetsCount } from '../../store';
import useSendToWidgetBetslipData from '../useSendToWidgetBetslipData';

const { SHOW_BETSLIP_INFO_BOX, HIDE_BETSLIP_INFO_BOX } = POST_MESSAGE_TYPES;

const useBetSlipInIframe = (ref) => {
  const betsCount = useBetsCount();
  const { isDesktop } = useDeviceStore();
  const { postMessage } = usePostMessage();
  const prevBetsLength = usePrevious(betsCount);
  const { multipleDay } = useGeneralRoutes();
  useSendToWidgetBetslipData();

  const isMultipleDay = !isEmpty(
    useMatchPath([multipleDay], {
      isReturnFullMatch: true
    })
  );

  const { betslipWidgetConfig, contentHeight } = useWidgetStore([
    'betslipWidgetConfig',
    'contentHeight'
  ]);
  const { distanceToBottomInIframe, betslipMaxHeight } = betslipWidgetConfig;
  const elementHeight = ref?.current?.getBoundingClientRect()?.height;

  useEffect(() => {
    if (!isDesktop) {
      if (prevBetsLength === 0 && betsCount > 0 && !isMultipleDay) {
        postMessage(SHOW_BETSLIP_INFO_BOX, '');
      } else if (betsCount === 0) {
        postMessage(HIDE_BETSLIP_INFO_BOX, '');
      }
    }
  }, [betsCount, isDesktop, prevBetsLength]);

  return useMemo(() => {
    if (IS_WIDGET && appInIframe()) {
      const betSlipPosition = contentHeight - distanceToBottomInIframe;

      if (distanceToBottomInIframe >= elementHeight) {
        return {
          style: {
            bottom: `${betSlipPosition < 0 ? 0 : betSlipPosition}px`
          },
          infoBoxHidden: true,
          betslipMaxHeight
        };
      }
      return {
        style: {
          bottom: `${contentHeight - elementHeight}px`
        },
        infoBoxHidden: true,
        betslipMaxHeight
      };
    }
    return {};
  }, [
    contentHeight,
    distanceToBottomInIframe,
    elementHeight,
    IS_WIDGET,
    betslipMaxHeight
  ]);
};

export default useBetSlipInIframe;
