import callGtmEvent from './index';

const spy = jest.spyOn(console, 'log').mockImplementation();

describe('callGtmEvent', () => {
  it('check called callGtmEvent', () => {
    const mockWindowGtag = jest.fn();
    window.gtag = mockWindowGtag;

    callGtmEvent('eventName', {
      event_category: 'test',
      event_label: 'test'
    });

    expect(mockWindowGtag).toHaveBeenCalledTimes(1);
  });

  it('check catch, called console', () => {
    window.gtag = () => {
      throw new TypeError();
    };

    callGtmEvent('eventName', {
      event_category: 'test',
      event_label: 'test'
    });
    expect(spy).toHaveBeenCalledWith('gtag error', expect.any(TypeError));
  });
});
