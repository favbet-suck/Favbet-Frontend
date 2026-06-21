import { render, waitFor } from '@testing-library/react';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { HeaderScripts } from './index';

jest.unmock('@namespace/common/src/hooks/useHead');

interface WindowWithOnPageShow extends Window {
  onpageshow: ((ev: { persisted: boolean }) => void) | null;
}

const renderWithHead = () => {
  const head = createHead();

  return render(
    <UnheadProvider head={head}>
      <HeaderScripts />
    </UnheadProvider>
  );
};

describe('HeaderScripts', () => {
  it('renders a script with the expected content', async () => {
    renderWithHead();

    await waitFor(() => {
      const script = document.head.querySelector('script');

      expect(script).toBeTruthy();
      const html = script?.innerHTML ?? '';

      expect(html).toContain('onpageshow');
      expect(html).toContain('event.persisted');
      expect(html).toContain('window.location.reload');
    });
  });

  it('registers window.onpageshow handler that reloads on persisted navigation', async () => {
    renderWithHead();

    await waitFor(() => {
      const script = document.head.querySelector('script');
      const code = script?.innerHTML ?? '';
      // eslint-disable-next-line no-new-func
      new Function(code)();

      const w = window as unknown as WindowWithOnPageShow;
      expect(typeof w.onpageshow).toBe('function');

      const mockReload = jest.fn();
      Object.defineProperty(window, 'location', {
        configurable: true,
        writable: true,
        value: { reload: mockReload } as unknown as Location
      });

      w.onpageshow?.({ persisted: true });
      expect(mockReload).toHaveBeenCalledTimes(1);

      w.onpageshow?.({ persisted: false });
      expect(mockReload).toHaveBeenCalledTimes(1);
    });
  });
});
