import { useEffect, useRef } from 'react';
import Barcode from 'react-barcode';
import { createPortal } from 'react-dom';
import { AText, Box } from '@alf/uikit';
import { BARCODE_FORMAT } from '@namespace/bets/src/constants';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useBasketField, useBetslipStore } from '../../../../../../store';
import formatBarCode from '../../../../../../utils/formatBarCode';
import PrintBet from './components/PrintBet';

import styles from './index.module.css';

const PreOrder = () => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { isPreOrderDone, showPreorder } = useBetslipStore([
    'isPreOrderDone',
    'showPreorder'
  ]);
  const ticketId = useBasketField('ticket_id');

  // for printing preorder bets
  const printScreenContainer = useRef(document.createElement('div'));
  const bodyRef = useRef(document.body);
  useEffect(() => {
    const appendPrintContainer = () =>
      bodyRef.current.appendChild(printScreenContainer.current);
    const removePrintContainer = () =>
      bodyRef.current.removeChild(printScreenContainer.current);
    if (isPreOrderDone) {
      window.addEventListener('beforeprint', appendPrintContainer);
      window.addEventListener('afterprint', removePrintContainer);
    }

    return () => {
      window.removeEventListener('beforeprint', appendPrintContainer);
      window.removeEventListener('afterprint', removePrintContainer);
    };
  }, [isPreOrderDone]);

  return (
    <>
      {printScreenContainer.current &&
        createPortal(<PrintBet />, printScreenContainer.current)}
      {isPreOrderDone && showPreorder && (
        <Box direction="column" bottom="m" className={styles.preorderContainer}>
          <AText
            size="l"
            breed="BU"
            color="betslip_txt_color_1"
            align="center"
            className={styles.title}
          >
            {t(
              `betslip.title.${
                isDesktop ? 'preorderDesktop' : 'preorderMobile'
              }`
            )}
          </AText>
          <Box justify="center" className={styles.barcode}>
            <Barcode
              value={formatBarCode(ticketId)}
              format={BARCODE_FORMAT}
              background="transparent"
              height={60}
              fontSize={18}
              margin={0}
              marginRight={30}
              marginLeft={30}
              font="Roboto, sans-serif"
              text={formatBarCode(ticketId)}
              textMargin={2}
            />
          </Box>
        </Box>
      )}
    </>
  );
};

export default PreOrder;
