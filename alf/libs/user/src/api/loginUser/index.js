import { camelizeKeys } from 'humps';
import { isEmpty } from 'lodash-es';
import { postAsJson, postAsUriParameters } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';

export const loginUser = async ({
  username,
  password,
  captcha,
  type = 'email',
  affiliateParams,
  reCaptchaData,
  options = {}
}) => {
  if (import.meta.env.USE_OLD_LOGIN_API_ENDPOINT === 'true') {
    const isWithBraces = false;
    const isAccountStatuses = false;
    const response = await postAsUriParameters(
      '/accounting/api/login',
      {
        username,
        password,
        captcha,
        ...(affiliateParams ? { affiliateParams } : {})
      },
      isWithBraces,
      isAccountStatuses,
      reCaptchaData
    );
    const [error] = Object.values(response);

    if (error?.error === 'yes') {
      throw Error(camelizeKeys(error));
    }

    return response;
  }

  const body = {
    type,
    key: username,
    password,
    captcha,
    ...affiliateParams,
    ...(!isEmpty(options) ? { device_options: options } : {})
  };

  const response = await postAsJson({
    url: apiRoutes.authUser,
    body,
    headers: {
      'Content-Type': 'application/json',
      ...reCaptchaData?.headers
    }
  });

  const [error] = Object.values(response);
  if (error?.error === 'yes' || error?.status === 'error') {
    throw Error(camelizeKeys(error));
  }

  return response;
};
