import { Accordion } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { Icon } from '@namespace/icons2';
import { useJackpotByType } from '../../../../../../jackpotsStore';
import { JackpotType } from '../../../../../../types';
import { JackpotItemInGameDetails } from '../JackpotItemInGameDetails';
import { JackpotItemInGameShortInfo } from '../JackpotItemInGameShortInfo';

import styles from './index.module.css';

export const JackpotItemInGame = ({
  jackpotType,
  isDetailsOpen,
  onToggle
}: {
  jackpotType: JackpotType;
  isDetailsOpen: boolean;
  onToggle: (open: boolean) => void;
}) => {
  const {
    isShowInHouseJackpotGamesNameAsLink = false
  }: { isShowInHouseJackpotGamesNameAsLink?: boolean } = useOtherSettings();
  const jackpotInfo = useJackpotByType(jackpotType);

  return (
    <Accordion
      title={
        <JackpotItemInGameShortInfo
          jackpotType={jackpotType}
          jackpotInfo={jackpotInfo}
        />
      }
      icon={
        <Icon
          color="txt_color_4"
          size="s"
          name={`icons/general/nav/${isDetailsOpen ? 'collapse' : 'expand'}`}
          data-role="jackpot-collapser"
        />
      }
      isOpen={isDetailsOpen}
      onToggle={onToggle}
      classNames={{
        headerClassName: styles.accordionHeader,
        containerClassName: `${styles.accordionContainer} ${
          styles[`accordionContainer-${jackpotType}`]
        }`,
        iconWrapperClassName: styles.arrowIcon
      }}
      data-role="jackpot-in-game-item"
    >
      <JackpotItemInGameDetails
        jackpotInfo={jackpotInfo}
        isShowInHouseJackpotGamesNameAsLink={
          isShowInHouseJackpotGamesNameAsLink
        }
      />
    </Accordion>
  );
};
