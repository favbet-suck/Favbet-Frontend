import { render, screen } from '@testing-library/react';
import PrivateContentLoader from './index';

jest.mock('../../store', () => ({
  useUserInfoLoaded: jest
    .fn()
    .mockReturnValue({ userInfoLoaded: true, isLoggedIn: true })
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props) => global.mockComponent('Icon')(props)
}));

describe('PrivateContentLoader', () => {
  it('render userInfoLoaded for User', () => {
    render(
      <PrivateContentLoader>
        <div>Content</div>
      </PrivateContentLoader>
    );
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});
