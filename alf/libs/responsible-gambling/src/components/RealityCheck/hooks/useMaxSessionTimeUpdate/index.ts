import { useEffect } from 'react';
import { is } from 'ramda';
import { IMaxSessionTime } from '../../types';

interface IProps {
  value: null | number;
  onUpdate: (value: IMaxSessionTime) => void;
}

const useMaxSessionTimeUpdate = ({ value, onUpdate }: IProps) => {
  useEffect(() => {
    if (is(Number, value)) {
      onUpdate({ maxSessionTime: value / 60 });
    }
  }, [value, onUpdate]);
};

export default useMaxSessionTimeUpdate;
