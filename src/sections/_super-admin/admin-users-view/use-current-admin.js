import { useSelector } from 'react-redux';

import { getCurrentAdmin } from './mocks/mock-data';

export function useCurrentAdmin() {
  const { user } = useSelector((state) => state.user);

  return getCurrentAdmin(user?.basicInfo?.email);
}
