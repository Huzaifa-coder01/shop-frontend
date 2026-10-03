import { useSelector } from 'react-redux';
import { _mock } from 'src/_mock';
import { selectUser } from 'src/store/slices/userSlice';

export function useMockedUser() {
  const reduxUser = useSelector(selectUser);

  return { user: reduxUser };
}
