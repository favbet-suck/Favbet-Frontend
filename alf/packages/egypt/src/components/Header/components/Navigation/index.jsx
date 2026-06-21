import {
  HEADER_COMPONENTS,
  Navigation as NavigationComponent
} from '@namespace/layout';
import NavMenuItem from './components/NavMenuItem';

const Navigation = ({ id }) => {
  return (
    <NavigationComponent
      id={id}
      componentsMap={{ [HEADER_COMPONENTS.NAV_MENU_ITEM]: NavMenuItem }}
    />
  );
};

export default Navigation;
