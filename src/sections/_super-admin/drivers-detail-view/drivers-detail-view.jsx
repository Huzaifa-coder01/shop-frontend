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

import { getCarOwnerById } from '../drivers-view/mocks/mock-data';

import { DriversDetailHeader } from './components/drivers-detail-header';
import { DriversOverviewTab } from './components/drivers-overview-tab';
import { DriversFleetTab } from './components/drivers-fleet-tab';
import { DriversVehicleApprovalTab } from './components/drivers-vehicle-approval-tab';
import { DriversComplianceTab } from './components/drivers-compliance-tab';
import { DriversPricingTab } from './components/drivers-pricing-tab';
import { DriversRosterTab } from './components/drivers-roster-tab';
import { DriversAssignmentTab } from './components/drivers-assignment-tab';
import { DriversLiveMapTab } from './components/drivers-live-map-tab';
import { DriversPerformanceTab } from './components/drivers-performance-tab';
import { DriversTripAuditTab } from './components/drivers-trip-audit-tab';
import { DriversIncidentsTab } from './components/drivers-incidents-tab';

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
    value: 'fleet',
    label: 'Fleet & Maintenance',
    icon: <Iconify icon="solar:bus-bold" width={20} />,
  },

  {
    value: 'vehicle-approval',
    label: 'Vehicle Approval',
    icon: <Iconify icon="solar:clipboard-check-bold" width={20} />,
  },

  {
    value: 'compliance',
    label: 'Document Expiry',
    icon: <Iconify icon="solar:shield-warning-bold" width={20} />,
  },

  {
    value: 'pricing',
    label: 'Pricing & Categories',
    icon: <Iconify icon="solar:tag-price-bold" width={20} />,
  },

  {
    value: 'drivers',
    label: 'Drivers',
    icon: <Iconify icon="solar:users-group-rounded-bold" width={20} />,
  },

  {
    value: 'assignment',
    label: 'Assignment Rules',
    icon: <Iconify icon="solar:routing-2-bold" width={20} />,
  },

  {
    value: 'live-map',
    label: 'Live Map',
    icon: <Iconify icon="solar:map-point-wave-bold" width={20} />,
  },

  {
    value: 'performance',
    label: 'Performance',
    icon: <Iconify icon="solar:chart-2-bold" width={20} />,
  },

  {
    value: 'trips',
    label: 'Trip Audit',
    icon: <Iconify icon="solar:history-bold" width={20} />,
  },

  {
    value: 'incidents',
    label: 'Incident Log',
    icon: <Iconify icon="solar:danger-triangle-bold" width={20} />,
  },
];

// ----------------------------------------------------------------------

const DriversDetailView = () => {
  const { id } = useParams();

  const tabs = useTabs('overview');

  const owner = getCarOwnerById(id);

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
          heading="Owner / Driver Details"
          links={[
            {
              name: 'Dashboard',
              href: paths.superAdminDashboard.root,
            },
            {
              name: 'Owners & Drivers',
              href: paths.superAdminDashboard.drivers,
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
          title="Owner / Driver not found"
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
        heading="Owner / Driver Details"
        links={[
          {
            name: 'Dashboard',
            href: paths.superAdminDashboard.root,
          },
          {
            name: 'Owners & Drivers',
            href: paths.superAdminDashboard.drivers,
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

      <DriversDetailHeader owner={owner} status={status} onChangeStatus={setStatus} />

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

      {tabs.value === 'overview' && <DriversOverviewTab owner={owner} />}

      {tabs.value === 'fleet' && <DriversFleetTab owner={owner} />}

      {tabs.value === 'vehicle-approval' && <DriversVehicleApprovalTab owner={owner} />}

      {tabs.value === 'compliance' && <DriversComplianceTab owner={owner} />}

      {tabs.value === 'pricing' && <DriversPricingTab owner={owner} />}

      {tabs.value === 'drivers' && <DriversRosterTab owner={owner} />}

      {tabs.value === 'assignment' && <DriversAssignmentTab owner={owner} />}

      {tabs.value === 'live-map' && <DriversLiveMapTab owner={owner} />}

      {tabs.value === 'performance' && <DriversPerformanceTab owner={owner} />}

      {tabs.value === 'trips' && <DriversTripAuditTab owner={owner} />}

      {tabs.value === 'incidents' && <DriversIncidentsTab owner={owner} />}
    </Box>
  );
};

export default DriversDetailView;
