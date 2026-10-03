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

import { getPropertyOwnerById } from '../property-owners-view/mocks/mock-data';

import { PropertyOwnerDetailHeader } from './components/property-owners-detail-header';
import { PropertyOwnerOverviewTab } from './components/property-owners-overview-tab';
import { PropertyOwnerVerificationTab } from './components/property-owners-verification-tab';
import { PropertyOwnerPropertiesTab } from './components/property-owners-properties-tab';
import { PropertyOwnerPayoutsTab } from './components/property-owners-payouts-tab';
import { PropertyOwnerApprovalQueueTab } from './components/property-owners-approval-tab';
import { PropertyOwnerHistoryTab } from './components/property-owners-history-tab';
import { PropertyOwnerCalendarTab } from './components/property-owners-calendar-tab';

// ----------------------------------------------------------------------
// TABS
// ----------------------------------------------------------------------

const TABS = [
  {
    value: 'overview',
    label: 'Overview',
    icon: <Iconify icon="solar:user-id-bold" width={20} />,
  },

  {
    value: 'verification',
    label: 'Verification',
    icon: <Iconify icon="solar:shield-check-bold" width={20} />,
  },

  {
    value: 'properties',
    label: 'Properties',
    icon: <Iconify icon="solar:buildings-2-bold" width={20} />,
  },

  {
    value: 'payouts',
    label: 'Payout Account',
    icon: <Iconify icon="solar:card-bold" width={20} />,
  },

  {
    value: 'approval',
    label: 'Approval Queue',
    icon: <Iconify icon="solar:clipboard-check-bold" width={20} />,
  },

  {
    value: 'calendar',
    label: 'Calendar',
    icon: <Iconify icon="solar:calendar-mark-bold" width={20} />,
  },

  {
    value: 'history',
    label: 'Change History',
    icon: <Iconify icon="solar:history-bold" width={20} />,
  },
];

// ----------------------------------------------------------------------

const PropertyOwnerDetailView = () => {
  const { id } = useParams();

  const tabs = useTabs('overview');

  const owner = getPropertyOwnerById(id);

  const [status, setStatus] = useState(owner?.status);

  // --------------------------------------------------------------------
  // NOT FOUND
  // --------------------------------------------------------------------

  if (!owner) {
    return (
      <Box
        sx={{
          px: {
            xs: 2,
            md: 6,
          },
          pb: 5,
          pt: 3,
        }}
      >
        <CustomBreadcrumbs
          heading="Property Owner Details"
          links={[
            {
              name: 'Dashboard',
              href: paths.superAdminDashboard.root,
            },
            {
              name: 'Property Owners',
              href: paths.superAdminDashboard.propertyOwners,
            },
            {
              name: 'Not found',
            },
          ]}
          sx={{
            mb: {
              xs: 3,
              md: 5,
            },
          }}
        />

        <EmptyContent
          filled
          title="Property Owner not found"
          sx={{
            py: 10,
          }}
        />
      </Box>
    );
  }

  // --------------------------------------------------------------------
  // RENDER
  // --------------------------------------------------------------------

  return (
    <Box
      sx={{
        px: {
          xs: 2,
          md: 6,
        },
        pb: 5,
        pt: 3,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ============================================================ */}
      {/* BREADCRUMBS */}
      {/* ============================================================ */}

      <CustomBreadcrumbs
        heading="Property Owner Details"
        links={[
          {
            name: 'Dashboard',
            href: paths.superAdminDashboard.root,
          },
          {
            name: 'Property Owners',
            href: paths.superAdminDashboard.propertyOwners,
          },
          {
            name: owner.name,
          },
        ]}
        sx={{
          mb: {
            xs: 3,
            md: 5,
          },
        }}
      />

      {/* ============================================================ */}
      {/* OWNER HEADER */}
      {/* ============================================================ */}

      <PropertyOwnerDetailHeader owner={owner} status={status} onChangeStatus={setStatus} />

      {/* ============================================================ */}
      {/* TABS */}
      {/* ============================================================ */}

      <Card
        sx={{
          mb: 3,
        }}
      >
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

      {tabs.value === 'overview' && <PropertyOwnerOverviewTab owner={owner} />}

      {tabs.value === 'verification' && <PropertyOwnerVerificationTab owner={owner} />}

      {tabs.value === 'properties' && <PropertyOwnerPropertiesTab owner={owner} />}

      {tabs.value === 'approval' && <PropertyOwnerApprovalQueueTab owner={owner} />}

      {tabs.value === 'payouts' && <PropertyOwnerPayoutsTab owner={owner} />}

      {tabs.value === 'calendar' && <PropertyOwnerCalendarTab owner={owner} />}

      {tabs.value === 'history' && <PropertyOwnerHistoryTab owner={owner} />}
    </Box>
  );
};

export default PropertyOwnerDetailView;
