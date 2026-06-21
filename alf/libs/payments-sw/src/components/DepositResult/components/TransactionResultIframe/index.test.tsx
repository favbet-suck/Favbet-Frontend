import { render } from '@testing-library/react';
import { Iframe } from '@alf/uikit';
import { TransactionResultIframe } from './index';

jest.mock('@alf/uikit', () => ({
  Iframe: jest.fn(() => <div>Iframe Mock</div>)
}));

describe('TransactionResultIframe', () => {
  it('should render Iframe component with correct props', () => {
    render(<TransactionResultIframe src="https://example.com" />);

    expect(Iframe).toHaveBeenCalledWith(
      {
        allow:
          'accelerometer; autoplay; camera; encrypted-media; gyroscope; payment',
        className: 'iframe',
        src: 'https://example.com'
      },
      undefined
    );
  });
});
