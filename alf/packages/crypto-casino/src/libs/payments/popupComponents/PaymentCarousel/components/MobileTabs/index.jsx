import { Box } from '@alf/uikit';
import {
  findMoreCurrenciesSelected,
  sliceMoreCurrenciesData
} from '../../../../utils';
import { MoreSlide } from '../MoreSlide';
import { Slide } from '../Slide';

import styles from './index.module.css';

export const MobileTabs = ({
  data,
  onSelect,
  onClickMore,
  selectedTab,
  selectedMethod
}) => {
  const mainTabs = data.slice(0, 2);
  const moreData = sliceMoreCurrenciesData(data, 2);
  const moreSelected = findMoreCurrenciesSelected(moreData, selectedMethod);

  const onTabClick = (index) => {
    if (index === mainTabs.length) {
      onClickMore();

      return;
    }

    onSelect({ index });
  };

  const renderTabs = () => {
    return (
      <>
        {mainTabs.map(({ serviceId, icon, name }, idx) => (
          <Slide
            key={serviceId}
            serviceId={serviceId}
            isSelected={serviceId === selectedMethod}
            icon={icon}
            name={name}
            onClick={() => onTabClick(idx)}
            customClassName={styles.tab}
          />
        ))}
        {moreData.length > 0 ? (
          <MoreSlide
            data={moreData}
            isSelected={moreSelected}
            onClick={() => onTabClick(2)}
          />
        ) : null}
      </>
    );
  };

  if (!selectedTab) {
    return null;
  }

  return <Box className={styles.wrapper}>{renderTabs()}</Box>;
};
