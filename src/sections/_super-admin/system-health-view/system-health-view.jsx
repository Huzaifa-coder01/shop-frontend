import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';

import { BlacklistSection } from './components/blacklist-section';
import { CacheSection } from './components/cache-section';
import { ErrorLogSection } from './components/error-log-section';
import { FraudRulesSection } from './components/fraud-rules-section';
import { HealthStatusSection } from './components/health-status-section';
import { IncidentLogSection } from './components/incident-log-section';
import { LoginAnomaliesSection } from './components/login-anomalies-section';
import { MaintenanceSection } from './components/maintenance-section';
import { PushHealthSection } from './components/push-health-section';
import { QueuesJobsSection } from './components/queues-jobs-section';
import { ReleasesSection } from './components/releases-section';
import { StorageSection } from './components/storage-section';
import { UptimeAlertsSection } from './components/uptime-alerts-section';
import { SERVICE_STATUS_MAP, SLO, canRetry, fMs, fUptime, getMaintenanceStatus, getOverallStatus, isIncidentOpen } from './system-health-config';
import { ERROR_LOGS, SERVICES, UPTIME_SERIES, getAlerts, getJobs, getMaintenanceWindows } from './mocks/mock-system-health';
import { getIncidents, getLoginAnomalies } from './mocks/mock-security';

// ----------------------------------------------------------------------
// Each section renders its own Grid container, so a section gets its own
// heading and the page reads top to bottom rather than behind tabs.
// ----------------------------------------------------------------------

function Section({ title, description, children }) {
  return (
    <Box sx={{ mt: 5 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6">{title}</Typography>

        {description && (
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        )}
      </Box>

      {children}
    </Box>
  );
}

// ----------------------------------------------------------------------
// System Health — one dashboard covering the running platform and the
// risk side of it: services, uptime, errors, queues, cache, storage,
// releases, maintenance, push, suspicious logins, incidents, the fraud
// engine and the blacklist.
// ----------------------------------------------------------------------

export default function SystemHealthView() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const overall = getOverallStatus(SERVICES);
  const overallMeta = SERVICE_STATUS_MAP[overall];

  const alerts = getAlerts();
  const incidents = getIncidents();
  const anomalies = getLoginAnomalies();
  const windows = getMaintenanceWindows();

  const firingAlerts = alerts.filter((alert) => alert.status === 'Firing').length;
  const openIncidents = incidents.filter(isIncidentOpen).length;
  const openAnomalies = anomalies.filter((anomaly) => anomaly.status === 'Open').length;
  const fatalErrors = ERROR_LOGS.filter((row) => row.severity === 'Fatal' && !row.resolved).length;
  const retryableJobs = getJobs().filter(canRetry).length;
  const activeWindow = windows.find((window) => getMaintenanceStatus(window) === 'In progress');

  const uptimeValues = UPTIME_SERIES.series[0].data;
  const monthUptime = uptimeValues.reduce((sum, value) => sum + value, 0) / uptimeValues.length;
  const worstP95 = Math.max(...SERVICES.map((service) => service.p95Ms));

  // Six cards: three for the machines, three for what needs a person
  const kpis = [
    { title: 'Platform status', display: overall, icon: overallMeta.icon, color: overallMeta.color },
    {
      title: 'Uptime (30 days)',
      display: fUptime(monthUptime),
      icon: 'solar:clock-circle-bold',
      color: monthUptime >= SLO.uptime ? 'success' : 'warning',
    },
    {
      title: 'Slowest p95',
      display: fMs(worstP95),
      icon: 'solar:speedometer-max-bold',
      color: worstP95 > SLO.p95Ms ? 'warning' : 'success',
    },
    { title: 'Alerts firing', total: firingAlerts, icon: 'solar:bell-bing-bold', color: firingAlerts ? 'error' : 'success' },
    { title: 'Open incidents', total: openIncidents, icon: 'solar:danger-triangle-bold', color: openIncidents ? 'error' : 'success' },
    {
      title: 'Logins to review',
      total: openAnomalies,
      icon: 'solar:shield-warning-bold',
      color: openAnomalies ? 'error' : 'success',
    },
  ];

  const breadcrumbLinks = [{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'System Health' }];

  if (isLoading) {
    return (
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 8, pt: 3, minHeight: '70vh', display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="System Health" links={breadcrumbLinks} sx={{ mb: { xs: 3, md: 4 } }} />

        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <LinearProgress sx={{ width: { xs: '100%', sm: 360 } }} />
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ px: { xs: 2, md: 6 }, pb: 8, pt: 3, display: 'flex', flexDirection: 'column' }}>
      <CustomBreadcrumbs
        heading="System Health"
        links={breadcrumbLinks}
        action={
          <Stack direction="row" spacing={1} alignItems="center">
            {activeWindow && (
              <Label variant="soft" color="warning" startIcon={<Iconify icon="solar:settings-bold" />}>
                Maintenance running
              </Label>
            )}

            <Label variant="soft" color={overallMeta.color} startIcon={<Iconify icon={overallMeta.icon} />}>
              {overall}
            </Label>
          </Stack>
        }
        sx={{ mb: { xs: 3, md: 4 } }}
      />

      {/* Two rows of three: the machines on top, what needs a person below */}
      <Grid container spacing={3}>
        {kpis.map((item) => (
          <Grid key={item.title} xs={12} sm={6} md={4}>
            <AppKpiCard item={item} />
          </Grid>
        ))}
      </Grid>

      <Section title="Services" description="Every API, database, queue, storage and push dependency, and what response times look like today.">
        <HealthStatusSection />
      </Section>

      <Section title="Uptime & alerts" description="Thirty days against the objective, and what is firing right now.">
        <UptimeAlertsSection />
      </Section>

      <Section title="Errors & exceptions" description={`${fatalErrors} fatal issue${fatalErrors === 1 ? '' : 's'} still open. Filter by severity, service or environment.`}>
        <ErrorLogSection />
      </Section>

      <Section title="Background jobs & queues" description={`${retryableJobs} failed job${retryableJobs === 1 ? '' : 's'} can still be retried.`}>
        <QueuesJobsSection />
      </Section>

      <Section title="Cache" description="Hit rates by store, and selective invalidation per namespace.">
        <CacheSection />
      </Section>

      <Section title="Storage & bandwidth" description="How much is stored, how fast it is growing, and what egress costs.">
        <StorageSection />
      </Section>

      <Section title="Push notifications" description="Delivery health across Android, iOS and web.">
        <PushHealthSection />
      </Section>

      <Section title="Releases" description="What every app is shipping, how fast it is being adopted, and whether it is crashing.">
        <ReleasesSection />
      </Section>

      <Section title="Scheduled maintenance" description="Planned windows and the notice users were given.">
        <MaintenanceSection />
      </Section>

      <Section title="Login anomalies" description="Impossible travel and new-device sign-ins that have not been explained yet.">
        <LoginAnomaliesSection />
      </Section>

      <Section title="Incidents" description="What broke, how long it lasted, and what was done about it.">
        <IncidentLogSection />
      </Section>

      <Section title="Fraud engine" description="Thresholds, velocity rules and risk scoring applied to every transaction.">
        <FraudRulesSection />
      </Section>

      <Section title="Blacklist" description="Users, devices, cards and IP ranges the platform refuses.">
        <BlacklistSection />
      </Section>
    </Box>
  );
}
