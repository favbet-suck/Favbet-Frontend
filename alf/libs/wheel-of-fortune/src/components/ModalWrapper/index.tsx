import { useOtherSettings } from '@namespace/cms';
import { useWheelHashBridge } from '../../hooks/useWheelHashBridge';
import { useWheelStore } from '../../store';
import { WheelSettings } from '../../types';
import { WheelModal } from '../Modal';

export const ModalWrapper = () => {
  const {
    wheelOfFortune = { enabled: false, settings: [] }
  }: { wheelOfFortune: WheelSettings } = useOtherSettings();
  const { enabled } = wheelOfFortune;

  const isModalOpened = useWheelStore('isModalOpened');

  useWheelHashBridge();

  if (!enabled) {
    return null;
  }

  return <>{isModalOpened && <WheelModal />}</>;
};
