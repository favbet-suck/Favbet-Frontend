import { ENDPOINTS } from '@namespace/endpoints';
import { formatAsUriParameters, getResourceFromCms } from '@namespace/helpers';

const { CSR } = ENDPOINTS.CMS.PRESETS;

export const getCmsPresets = async (data = {}) => {
  const { presets = [] } = data;
  const presetNames = presets.length
    ? `?${formatAsUriParameters({ presetsNames: presets }, true)}`
    : '';

  return getResourceFromCms(`${CSR}${presetNames}`).catch((e) =>
    console.log(e)
  );
};
