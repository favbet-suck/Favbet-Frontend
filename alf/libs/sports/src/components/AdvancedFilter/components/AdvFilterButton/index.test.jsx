import { fireEvent, render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { useAdvFilterStore } from '../../../../storeAdvFilter';
import { AdvFilterButton } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest
    .fn()
    .mockReturnValue({ isSportsBookAdvFilterEnabled: true })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: (k) => k
  })
}));

describe('AdvFilterButton', () => {
  beforeEach(() => {
    useUserStore.setState({ role: 'user' });
    useAdvFilterStore.setState({ isAdvFilterOpened: false });
  });

  describe('should render', () => {
    it('default AdvFilterButton', () => {
      const { container } = render(<AdvFilterButton showTitle={true} />);

      expect(container).toMatchSnapshot();
    });

    it('opened AdvFilterButton', () => {
      useAdvFilterStore.setState({ isAdvFilterOpened: true });
      const { container } = render(<AdvFilterButton />);

      expect(container).toMatchSnapshot();
    });
  });

  describe('should not render', () => {
    it('if AdvFilter is disabled', () => {
      useOtherSettings.mockReturnValueOnce({
        isSportsBookAdvFilterEnabled: false
      });
      const { container } = render(<AdvFilterButton />);

      expect(container).toMatchSnapshot();
    });

    it('for guest', () => {
      useUserStore.setState({ role: 'guest' });
      const { container } = render(<AdvFilterButton />);

      expect(container).toMatchSnapshot();
    });
  });

  describe('click', () => {
    it('should open AdvFilter', () => {
      const { container } = render(<AdvFilterButton />);
      const inputNode = container.querySelector('.button');
      fireEvent.click(inputNode);

      expect(useAdvFilterStore.getState().isAdvFilterOpened).toBe(true);
    });

    it('should close AdvFilter', () => {
      useAdvFilterStore.setState({ isAdvFilterOpened: true });
      const { container } = render(<AdvFilterButton />);
      const inputNode = container.querySelector('.button');
      fireEvent.click(inputNode);

      expect(useAdvFilterStore.getState().isAdvFilterOpened).toBe(false);
    });
  });
});
