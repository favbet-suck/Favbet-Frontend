import { waitForElement } from './index';

describe('waitForElement', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    window.requestAnimationFrame = jest.fn((cb: FrameRequestCallback) =>
      window.setTimeout(cb, 0)
    );
    window.cancelAnimationFrame = jest.fn((id: number) => clearTimeout(id));
  });

  afterEach(() => {
    jest.useRealTimers();
    document.body.innerHTML = '';
  });

  it('resolves when the element is found', async () => {
    const promise = waitForElement('.target');

    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'target';
      document.body.appendChild(el);
    }, 10);

    jest.advanceTimersByTime(20);

    await expect(promise).resolves.toBe(document.querySelector('.target'));
  });

  it('resolves only when the optional predicate passes', async () => {
    const promise = waitForElement('.target', {
      checkEl: (el) => el.getAttribute('data-ready') === 'true'
    });

    const el = document.createElement('div');
    el.className = 'target';
    document.body.appendChild(el);

    setTimeout(() => {
      el.setAttribute('data-ready', 'true');
    }, 10);

    jest.advanceTimersByTime(20);

    await expect(promise).resolves.toBe(el);
  });

  it('rejects on an empty selector', async () => {
    await expect(waitForElement('')).rejects.toThrow('Empty selector');
  });

  it('rejects when the timeout is reached', async () => {
    const promise = waitForElement('.missing', { timeout: 10 });

    jest.advanceTimersByTime(10);

    await expect(promise).rejects.toThrow('Not found,.missing');
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });
});
