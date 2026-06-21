import { get, ihubPost, post, postAsUriParameters, postRPC } from './index';

const arg = '/static/media/assistant/dictionary_ru.json';

const successResponse = {
  status: true
};

const error404Response = {
  status: 404,
  error: 'Not Found'
};

const error500Response = {
  status: 500,
  error: 'Internal Server Error'
};

describe('helpers/utils/fetch success', () => {
  beforeEach(() => {
    global.fetch = jest
      .fn()
      .mockImplementationOnce(() =>
        Promise.resolve(new global.Response(JSON.stringify(successResponse)))
      );
  });

  it('get, return {}', async () => {
    await expect(get(arg)).resolves.toEqual(successResponse);
  });

  it('post, return {}', async () => {
    await expect(post(arg)).resolves.toEqual(successResponse);
  });

  it('postRPC, return {}', async () => {
    await expect(postRPC(arg)).resolves.toEqual(successResponse);
  });

  it('ihubPost, return {}', async () => {
    await expect(ihubPost(arg)).resolves.toEqual(successResponse);
  });

  it('postAsUriParameters, return {}', async () => {
    await expect(postAsUriParameters(arg)).resolves.toEqual(successResponse);
  });
});

describe('helpers/utils/fetch error 4**', () => {
  beforeEach(() => {
    global.fetch = jest
      .fn()
      .mockImplementationOnce(() =>
        Promise.resolve(
          new global.Response(JSON.stringify(error404Response), { status: 404 })
        )
      );
  });

  it('get, return 404 error', async () => {
    await expect(get(arg)).rejects.toEqual(error404Response);
  });

  it('post, return 404 error', async () => {
    await expect(post(arg)).rejects.toEqual(error404Response);
  });

  it('postRPC, return 404 error', async () => {
    await expect(postRPC(arg)).rejects.toEqual(error404Response);
  });

  it('ihubPost, return 404 error', async () => {
    await expect(ihubPost(arg)).rejects.toEqual(error404Response);
  });

  it('postAsUriParameters, return 404 error', async () => {
    await expect(postAsUriParameters(arg)).rejects.toEqual(error404Response);
  });
});

describe('helpers/utils/fetch error 5**', () => {
  beforeEach(() => {
    global.fetch = jest
      .fn()
      .mockImplementationOnce(() =>
        Promise.resolve(
          new global.Response(JSON.stringify(error500Response), { status: 500 })
        )
      );
  });

  it('get, return 500 error', async () => {
    await expect(get(arg)).rejects.toEqual(error500Response);
  });

  it('post, return 500 error', async () => {
    await expect(post(arg)).rejects.toEqual(error500Response);
  });

  it('postRPC, return 500 error', async () => {
    await expect(postRPC(arg)).rejects.toEqual(error500Response);
  });

  it('ihubPost, return 500 error', async () => {
    await expect(ihubPost(arg)).rejects.toEqual(error500Response);
  });

  it('postAsUriParameters, return 500 error', async () => {
    await expect(postAsUriParameters(arg)).rejects.toEqual(error500Response);
  });
});
