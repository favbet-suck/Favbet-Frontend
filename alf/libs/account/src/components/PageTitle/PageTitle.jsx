import { useConfig, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import Header from '../../common/Header';

const PageTitle = ({
  id,
  classNames,
  arrow,
  isFullMobileHeaderLink,
  skipTitlePrefix
}) => {
  const { config } = useConfig(id);
  const {
    title = [],
    isShowSupportChat = false,
    isShowCustomChat = false,
    backLink
  } = config;
  const { isDesktop } = useDeviceStore();
  const { isNeedPageTitleDesktop = true } = useOtherSettings();

  if (!isNeedPageTitleDesktop && isDesktop) {
    return null;
  }

  return (
    <Header
      skipTitlePrefix={skipTitlePrefix}
      classNames={classNames}
      data-role="account_pageTitle"
      title={title}
      isShowSupportChat={isShowSupportChat}
      isShowCustomChat={isShowCustomChat}
      backLink={backLink}
      showArrowBack={!isDesktop}
      arrow={arrow}
      isFullMobileHeaderLink={!isDesktop && isFullMobileHeaderLink}
    />
  );
};

export default PageTitle;
