import { ConfirmModalV2 as CoreConfirmModal } from '@namespace/common';

export const ConfirmModal = (props) => {
  return (
    <CoreConfirmModal
      {...props}
      confirmButtonConfig={{
        intent: 'primary',
        actionType: 'color1',
        size: 'l'
      }}
    />
  );
};
