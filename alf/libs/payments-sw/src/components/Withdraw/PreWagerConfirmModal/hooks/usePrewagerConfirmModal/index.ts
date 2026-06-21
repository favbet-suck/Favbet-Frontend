import { useState } from 'react';
import { isEmpty, isNil } from 'ramda';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';

export const usePrewagerConfirmModal = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isPrewagerCancelConfirmed, setIsPrewagerCancelConfirmed] =
    useState(false);

  const activeWagerBonus = useActiveBsWithdrawBonus();
  const shouldShowModal =
    !isNil(activeWagerBonus) &&
    !isEmpty(activeWagerBonus) &&
    !isPrewagerCancelConfirmed;

  const handlePrewagerCancelConfirm = (cb = () => {}) => {
    setIsPrewagerCancelConfirmed(true);
    setIsModalVisible(false);
    cb();
  };

  return {
    isModalVisible,
    setIsModalVisible,
    shouldShowModal,
    confirmPrewagerCancel: handlePrewagerCancelConfirm
  };
};
