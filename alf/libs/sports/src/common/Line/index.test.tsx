import { render } from '@testing-library/react';
import Line from './index';

jest.mock('./LineComponent', () => ({
  __esModule: true,
  default: () => <div />
}));
jest.mock('@namespace/i18n', () => ({
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));
jest.mock('@namespace/layout');

describe('Line component: ', () => {
  it('should render with [data-role="c-preMatchEvents"]', () => {
    const { container } = render(<Line />);

    const element = container.querySelector('[data-role="c-preMatchEvents"]');
    expect(element).toBeInTheDocument();
  });
});
