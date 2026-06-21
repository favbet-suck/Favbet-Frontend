import { Box } from '@alf/uikit';
import { Br, getStory } from '@alf/uikit/helpers';
import PersonalOfficeMenuItem from './index';

export default getStory({
  title: 'Account | PersonalOfficeMenuItem',
  component: PersonalOfficeMenuItem
});

export const PersonalOfficeMenuItemDefault = () => (
  <Box direction="column">
    <PersonalOfficeMenuItem
      iconName="icons/user_menu/profile_desktop"
      title="title"
      count={3}
      link="/link"
    />
    <Br />
    <PersonalOfficeMenuItem
      iconName="icons/user_menu/profile_desktop"
      title="title"
      count={3}
      link="/link"
      intent="mobile"
    />
  </Box>
);
