import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';

const addUserToBonusModel = ({ userId, bonusModelId }) =>
  post(
    ENDPOINTS.PREWAGER.ADD_USER_TO_BONUS_MODEL,
    {
      user_id: String(userId),
      bonus_model_id: bonusModelId
    },
    { 'Content-Type': 'application/json' },
    'include',
    'same-origin'
  ).then(camelizeKeys);

export default addUserToBonusModel;
