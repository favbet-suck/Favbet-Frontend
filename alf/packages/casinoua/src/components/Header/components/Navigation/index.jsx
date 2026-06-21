import {
  HEADER_COMPONENTS,
  Navigation as NavigationComponent
} from '@namespace/layout';
import NavMenuItem from './components/NavMenuItem';

const Navigation = (props) => {
  return (
    <NavigationComponent
      {...props}
      componentsMap={{ [HEADER_COMPONENTS.NAV_MENU_ITEM]: NavMenuItem }}
    />
  );
};

export default Navigation;
