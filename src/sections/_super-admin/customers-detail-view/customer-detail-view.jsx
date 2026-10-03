import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Tab from '@mui/material/Tab';

import { useParams } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { CustomTabs } from 'src/components/custom-tabs';
import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';
import { useTabs } from 'src/hooks/use-tabs';

import { getUserById } from '../customers-view/mocks/mock-data';
import { CustomerBookingsTab } from './components/customer-bookings-tab';
import { CustomerDetailHeader } from './components/customer-detail-header';
import { CustomerReviewsTab } from './components/customer-reviews-tab';
import { CustomerKycTab } from './components/customer-kyc-tab';
import { CustomerOverviewTab } from './components/customer-overview-tab';
import { CustomerPaymentsTab } from './components/customer-payments-tab';
import { CustomerWalletTab } from './components/customer-wallet-tab';
import { CustomerTicketsTab } from './components/customer-tickets-tab';

const TABS = [
  {
    value: 'overview',
    label: 'Overview',
    icon: <Iconify icon="solar:user-id-bold" width={20} />,
  },
  {
    value: 'kyc',
    label: 'KYC & Identity',
    icon: <Iconify icon="solar:shield-check-bold" width={20} />,
  },
  {
    value: 'wallet',
    label: 'Wallet',
    icon: <Iconify icon="solar:wallet-money-bold" width={20} />,
  },
  {
    value: 'bookings',
    label: 'Bookings',
    icon: <Iconify icon="solar:calendar-mark-bold" width={20} />,
  },
  {
    value: 'payments',
    label: 'Payments',
    icon: <Iconify icon="solar:card-transfer-bold" width={20} />,
  },
  {
    value: 'tickets',
    label: 'Tickets',
    icon: <Iconify icon="solar:card-transfer-bold" width={20} />,
  },
  {
    value: 'reviews',
    label: 'Reviews',
    icon: <Iconify icon="solar:chat-round-line-bold" width={20} />,
  },
];

const CustomersDetailView = () => {
  const { id } = useParams();
  const tabs = useTabs('overview');

  const user = getUserById(id);

  const [status, setStatus] = useState(user?.status);

  if (!user) {
    return (
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3 }}>
        <CustomBreadcrumbs
          heading="Customer Details"
          links={[
            {
              name: 'Dashboard',
              href: paths.superAdminDashboard.root,
            },
            {
              name: 'Customers',
              href: paths.superAdminDashboard.customers,
            },
            {
              name: 'Not found',
            },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <EmptyContent filled title="Customer not found" sx={{ py: 10 }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        px: { xs: 2, md: 6 },
        pb: 5,
        pt: 3,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CustomBreadcrumbs
        heading="Customer Details"
        links={[
          {
            name: 'Dashboard',
            href: paths.superAdminDashboard.root,
          },
          {
            name: 'Customers',
            href: paths.superAdminDashboard.customers,
          },
          {
            name: user.name,
          },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <CustomerDetailHeader user={user} status={status} onChangeStatus={setStatus} />

      <Card sx={{ mb: 3 }}>
        <CustomTabs
          value={tabs.value}
          onChange={tabs.onChange}
          sx={{
            px: 2.5,
            overflowX: 'auto',
          }}
        >
          {TABS.map((tab) => (
            <Tab key={tab.value} value={tab.value} icon={tab.icon} iconPosition="start" label={tab.label} />
          ))}
        </CustomTabs>
      </Card>

      {tabs.value === 'overview' && <CustomerOverviewTab user={user} />}

      {tabs.value === 'kyc' && <CustomerKycTab user={user} />}

      {tabs.value === 'wallet' && <CustomerWalletTab user={user} />}

      {tabs.value === 'bookings' && <CustomerBookingsTab bookings={user.bookings || []} />}

      {tabs.value === 'payments' && <CustomerPaymentsTab payments={user.payments || []} />}

      {tabs.value === 'tickets' && <CustomerTicketsTab tickets={user.tickets || []} />}

      {tabs.value === 'reviews' && <CustomerReviewsTab reviews={user.reviews || []} />}
    </Box>
  );
};

export default CustomersDetailView;
