import { pinnacleLauncherControl } from '../pinnacleLauncherControl';

describe('pinnacleLauncherControl', () => {
  const originalWindowOpen = window.open;
  const mockWindowOpen = jest.fn();
  beforeAll(() => {
    window.open = mockWindowOpen;
  });

  afterAll(() => {
    window.open = originalWindowOpen;
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('opens a new window when origin ends with .tender88.com and action is OPEN_WINDOW with a valid URL', () => {
    const event = {
      origin: 'https://games.tender88.com',
      data: { action: 'OPEN_WINDOW', url: 'https://example.com' }
    } as MessageEvent;

    pinnacleLauncherControl(event);

    expect(mockWindowOpen).toHaveBeenCalledWith('https://example.com');
    expect(mockWindowOpen).toHaveBeenCalledTimes(1);
  });

  it('does not open a window when origin does not match .tender88.com', () => {
    const event = {
      origin: 'https://otherdomain.com',
      data: { action: 'OPEN_WINDOW', url: 'https://example.com' }
    } as MessageEvent;

    pinnacleLauncherControl(event);

    expect(mockWindowOpen).not.toHaveBeenCalled();
  });

  it('does not open a window when action is not OPEN_WINDOW', () => {
    const event = {
      origin: 'https://games.tender88.com',
      data: { action: 'OTHER_ACTION', url: 'https://example.com' }
    } as MessageEvent;

    pinnacleLauncherControl(event);

    expect(mockWindowOpen).not.toHaveBeenCalled();
  });

  it('does not open a window when url is missing', () => {
    const event = {
      origin: 'https://games.tender88.com',
      data: { action: 'OPEN_WINDOW' }
    } as MessageEvent;

    pinnacleLauncherControl(event);

    expect(mockWindowOpen).not.toHaveBeenCalled();
  });

  it('does not open a window when origin is missing', () => {
    const event = {
      data: { action: 'OPEN_WINDOW', url: 'https://example.com' }
    } as MessageEvent;

    pinnacleLauncherControl(event);

    expect(mockWindowOpen).not.toHaveBeenCalled();
  });
});
