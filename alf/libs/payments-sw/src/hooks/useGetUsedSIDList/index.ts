import { useEffect, useState } from 'react';
import { useUserStore } from '@namespace/user/src/store';
import { getUsedSidList } from '../../api/history';

export const useGetUsedSIDList = () => {
  const userId = useUserStore('id');
  const [sidList, setSidList] = useState<number[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const response = await getUsedSidList(userId);

        setSidList(response || []);
      } catch (error) {
        console.error(error);
      }
    })();
  }, [userId]);

  return sidList;
};
