import throttleEvents from './index';

jest.mock('lodash-es', () => ({
  throttle: jest.fn((data) => data)
}));

describe('socket/utils', () => {
  it('test throttleEvents util', async () => {
    const callback = jest.fn();
    const result = throttleEvents(callback);
    const event = {
      data: {
        event_id: 35682834,
        outcomes: []
      },
      type: 'outcome.update_list'
    };
    result(event);

    expect(callback).toHaveBeenCalledTimes(1);
  });
});
