import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';

import { useTabs } from 'src/hooks/use-tabs';

import { DashboardContent } from 'src/layouts/dashboard';
import { _userAbout, _userPlans, _userPayment, _userInvoices, _userAddressBook } from 'src/_mock';

import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { AccountGeneral } from '../account-general';
import { AccountBilling } from '../account-billing';
import { AccountSocialLinks } from '../account-social-links';
import { AccountNotifications } from '../account-notifications';
import { AccountChangePassword } from '../account-change-password';

const TABS = [
  { value: 'general', label: 'General', icon: <Iconify icon="solar:user-id-bold" width={24} /> },
  { value: 'changePassword', label: 'Change Password', icon: <Iconify icon="ic:round-vpn-key" width={24} /> },
];

export function AccountView() {
  const tabs = useTabs('general');

  const pathname = usePathname();

  const dashboardRoot = pathname.startsWith(paths.superAdminDashboard.root)
    ? paths.superAdminDashboard.root
    : paths.adminDashboard.root;

  return (
    <DashboardContent>
      <CustomBreadcrumbs heading="Account" links={[{ name: 'Dashboard', href: dashboardRoot }, { name: 'Profile' }]} sx={{ mb: { xs: 3, md: 5 } }} />

      <Tabs value={tabs.value} onChange={tabs.onChange} sx={{ mb: { xs: 3, md: 5 } }}>
        {TABS.map((tab) => (
          <Tab key={tab.value} label={tab.label} icon={tab.icon} value={tab.value} />
        ))}
      </Tabs>

      {tabs.value === 'general' && <AccountGeneral />}

      {tabs.value === 'changePassword' && <AccountChangePassword />}
    </DashboardContent>
  );
}
