import { useContext } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { PageComponentsContext, SiteSettingsContext } from '@namespace/cms';
import { ErrorBoundary } from '@namespace/common';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

type Component = {
  type: string;
  [key: string]: unknown;
};

type ComponentsMap = {
  [key: string]: React.ComponentType<{ id: string }>;
};

type Components = {
  [key: string]: Component;
};

type MenuContentProps = {
  column: string[];
  components: Components;
  componentsMap: ComponentsMap;
};

type SiteSettings = {
  components: Components;
  header: {
    guestMode: string[][];
    userMode: string[][];
  };
};

// todo similar with ColumnContent in Layout
const MenuContent = ({
  column = [],
  components,
  componentsMap
}: MenuContentProps) => (
  <>
    {column.map((componentId) => {
      const Content = components[componentId]
        ? componentsMap[components[componentId].type]
        : null;

      return Content ? (
        <ErrorBoundary componentId={componentId} key={componentId}>
          <Content id={componentId} />
        </ErrorBoundary>
      ) : null;
    })}
  </>
);

type HeaderWrapperProps = {
  classNames: {
    wrapperClass?: string;
    leftColClass?: string;
    centerColClass?: string;
    rightColClass?: string;
  };
};

const HeaderWrapper = ({ classNames = {} }: HeaderWrapperProps) => {
  const isLoggedIn = useIsLoggedIn();

  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);

  const componentsMap: ComponentsMap = useContext(PageComponentsContext);
  const { components, header } = settings;
  const { guestMode = [], userMode = [] } = header || {};
  const [leftMenu = [], centerMenu = [], rightMenu = []] = isLoggedIn
    ? userMode
    : guestMode;

  const {
    wrapperClass = '',
    leftColClass = '',
    centerColClass = '',
    rightColClass = ''
  } = classNames;

  return (
    <Box
      justify="between"
      align="center"
      className={clsx(styles.wrapper, wrapperClass)}
    >
      <Box
        data-role="header-left-menu"
        align="center"
        className={clsx(styles.leftCol, leftColClass)}
      >
        <MenuContent
          column={leftMenu}
          components={components}
          componentsMap={componentsMap}
        />
      </Box>
      <Box
        align="center"
        flexGrow={1}
        data-role="header-center-menu"
        className={clsx(styles.centerCol, centerColClass)}
      >
        <MenuContent
          column={centerMenu}
          components={components}
          componentsMap={componentsMap}
        />
      </Box>
      <Box
        align="center"
        className={clsx(styles.rightCol, rightColClass)}
        justify="end"
        gap="s"
      >
        <MenuContent
          column={rightMenu}
          components={components}
          componentsMap={componentsMap}
        />
      </Box>
    </Box>
  );
};

export default HeaderWrapper;
