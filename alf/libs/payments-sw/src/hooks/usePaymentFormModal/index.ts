import { useEffect, useState } from 'react';

export const usePaymentFormModal = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('');

  const showModal = (modalTitle: string, modalType = '') => {
    setTitle(modalTitle);
    setType(modalType);
    setIsOpenModal(true);
  };
  const hideModal = () => {
    setIsOpenModal(false);
    setType('');
  };

  useEffect(() => {
    if (isOpenModal) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpenModal]);

  return {
    showModal,
    hideModal,
    isOpenModal,
    modalTitle: title,
    modalType: type
  };
};
