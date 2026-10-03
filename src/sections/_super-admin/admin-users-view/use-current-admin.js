import { useSelector } from 'react-redux';

import { getCurrentAdmin } from './mocks/mock-data';

// ----------------------------------------------------------------------
// Resolves the signed-in user to their admin record, so audit entries and
// maker–checker decisions carry the real actor rather than a placeholder.
// ----------------------------------------------------------------------

export function useCurrentAdmin() {
  const { user } = useSelector((state) => state.user);

  return getCurrentAdmin(user?.basicInfo?.email);
}
