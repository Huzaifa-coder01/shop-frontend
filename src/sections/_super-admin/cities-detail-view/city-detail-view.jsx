import { useCallback, useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Tab from '@mui/material/Tab';

import { useParams } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomTabs } from 'src/components/custom-tabs';
import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';
import { toast } from 'src/components/snackbar';
import { useBoolean } from 'src/hooks/use-boolean';
import { useTabs } from 'src/hooks/use-tabs';

import { getAdmins, getRoles } from '../admin-users-view/mocks/mock-data';
import { CityQuickForm } from '../cities-view/components/city-quick-form';
import { getCities, getCityById, getCountries, getReadiness, updateCity } from '../cities-view/mocks/mock-cities';
import { CityAdminsTab } from './components/city-admins-tab';
import { CityChecklistTab } from './components/city-checklist-tab';
import { CityCommissionTaxTab } from './components/city-commission-tax-tab';
import { CityDetailHeader } from './components/city-detail-header';
import { CityOverviewTab } from './components/city-overview-tab';
import { CitySeasonalTab } from './components/city-seasonal-tab';
import { CityZonesTab } from './components/city-zones-tab';

// ----------------------------------------------------------------------

const TABS = [
  { value: 'overview', label: 'Overview', icon: 'solar:city-bold' },
  { value: 'zones', label: 'Zones & Coverage', icon: 'solar:map-point-bold' },
  { value: 'commission', label: 'Commission & Tax', icon: 'solar:sale-bold' },
  { value: 'seasonal', label: 'Seasonal Rules', icon: 'solar:calendar-bold' },
  { value: 'admins', label: 'Administrators', icon: 'solar:shield-user-bold' },
  { value: 'checklist', label: 'Launch Checklist', icon: 'solar:checklist-minimalistic-bold' },
];

// ----------------------------------------------------------------------
// City detail page. Reads and writes the same mock store as the list page
// so both stay in step during a session.
// ----------------------------------------------------------------------

const CityDetailView = () => {
  const { id } = useParams();
  const tabs = useTabs('overview');

  const cityForm = useBoolean();
  const [confirm, setConfirm] = useState(null);

  const [city, setCity] = useState(() => getCityById(id));
  const [isLoading, setIsLoading] = useState(true);
  const [countries] = useState(getCountries);
  const [admins] = useState(getAdmins);
  const [roles] = useState(getRoles);

  useEffect(() => {
    setIsLoading(true);
    setCity(getCityById(id));

    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [id]);

  const country = countries.find((item) => item.id === city?.countryId);
  const roleById = useMemo(() => Object.fromEntries(roles.map((role) => [role.id, role])), [roles]);

  const canManage = true;

  const apply = useCallback(
    (patch) => {
      updateCity(id, patch);
      setCity(getCityById(id));
    },
    [id]
  );

  // ---------------- city ----------------

  const handleSaveCity = useCallback(
    (data) => {
      apply(data);
      toast.success(`${data.name} updated`);
    },
    [apply]
  );

  const handleLaunch = useCallback(() => {
    if (country?.status !== 'Live') {
      toast.error(`${country?.name} is ${country?.status.toLowerCase()} — launch the country first`);
      return;
    }

    const readiness = getReadiness(city);
    const outstanding = (city.checklist ?? []).filter((item) => !item.done).length;
    const isResume = city.status === 'Paused';

    const applyLaunch = () => {
      apply({ status: 'Live', launchedAt: city.launchedAt ?? new Date().toISOString(), pausedAt: null, pauseReason: null });
      toast.success(`${city.name} is live`);
    };

    if (!isResume && readiness < 100) {
      setConfirm({
        title: `Launch ${city.name} early?`,
        content: `The launch checklist is ${readiness}% complete — ${outstanding} item${outstanding === 1 ? '' : 's'} still outstanding.`,
        actionLabel: 'Launch anyway',
        color: 'warning',
        onConfirm: applyLaunch,
      });
      return;
    }

    applyLaunch();
  }, [city, country, apply]);

  const handlePause = useCallback(() => {
    setConfirm({
      title: `Pause ${city.name}?`,
      content: 'New bookings stop straight away. Existing bookings are unaffected and you can resume at any time.',
      actionLabel: 'Pause city',
      color: 'warning',
      onConfirm: () => {
        apply({ status: 'Paused', pausedAt: new Date().toISOString(), pauseReason: 'Paused manually from the city page.' });
        toast.success(`${city.name} paused`);
      },
    });
  }, [city, apply]);

  // ---------------- zones ----------------

  const handleSaveZone = useCallback(
    (data, { isEdit, currentZone }) => {
      const zones = city.zones ?? [];

      if (isEdit) {
        apply({ zones: zones.map((zone) => (zone.id === currentZone.id ? { ...zone, ...data } : zone)) });
        toast.success(`${data.name} updated`);
        return;
      }

      const newZone = { ...data, id: `ZN-${id.split('-')[1]}-${Date.now().toString().slice(-4)}` };
      apply({ zones: [...zones, newZone] });
      toast.success(`${newZone.name} added`);
    },
    [city, id, apply]
  );

  const handleToggleZone = useCallback(
    (zone) => {
      const nextStatus = zone.status === 'Paused' ? 'Active' : 'Paused';
      apply({ zones: (city.zones ?? []).map((item) => (item.id === zone.id ? { ...item, status: nextStatus } : item)) });
      toast.success(`${zone.name} ${nextStatus === 'Paused' ? 'paused' : 'activated'}`);
    },
    [city, apply]
  );

  const handleRemoveZone = useCallback(
    (zone) => {
      setConfirm({
        title: `Remove ${zone.name}?`,
        content: 'The fence is deleted and any seasonal rule pointing at it falls back to the whole city.',
        actionLabel: 'Remove zone',
        onConfirm: () => {
          apply({
            zones: (city.zones ?? []).filter((item) => item.id !== zone.id),
            seasonalRules: (city.seasonalRules ?? []).map((rule) => (rule.zoneId === zone.id ? { ...rule, zoneId: 'all' } : rule)),
          });
          toast.success(`${zone.name} removed`);
        },
      });
    },
    [city, apply]
  );

  // ---------------- commission & tax ----------------

  const handleSaveCommission = useCallback(
    (data) => {
      apply({ commission: data });
      toast.success('Commission and fees saved');
    },
    [apply]
  );

  const handleSaveTax = useCallback(
    (data) => {
      apply({ tax: data });
      toast.success('Tax settings saved');
    },
    [apply]
  );

  // ---------------- seasonal rules ----------------

  const handleSaveRule = useCallback(
    (data, { isEdit, currentRule }) => {
      const rules = city.seasonalRules ?? [];

      if (isEdit) {
        apply({ seasonalRules: rules.map((rule) => (rule.id === currentRule.id ? { ...rule, ...data } : rule)) });
        toast.success(`${data.name} updated`);
        return;
      }

      apply({ seasonalRules: [...rules, { ...data, id: `SR-${Date.now().toString().slice(-5)}` }] });
      toast.success(`${data.name} added`);
    },
    [city, apply]
  );

  const handleRemoveRule = useCallback(
    (rule) => {
      apply({ seasonalRules: (city.seasonalRules ?? []).filter((item) => item.id !== rule.id) });
      toast.success(`${rule.name} removed`);
    },
    [city, apply]
  );

  // ---------------- administrators ----------------

  const handleAssignAdmin = useCallback(
    ({ adminId, scope }) => {
      const admin = admins.find((item) => item.id === adminId);
      apply({ admins: [...(city.admins ?? []), { adminId, scope, assignedAt: new Date().toISOString() }] });
      toast.success(`${admin?.name} assigned as ${scope}`);
    },
    [city, admins, apply]
  );

  const handleChangeScope = useCallback(
    (assignment, scope) => {
      apply({ admins: (city.admins ?? []).map((item) => (item.adminId === assignment.adminId ? { ...item, scope } : item)) });
      toast.success('Scope updated');
    },
    [city, apply]
  );

  const handleRemoveAdmin = useCallback(
    (assignment) => {
      const admin = admins.find((item) => item.id === assignment.adminId);
      apply({ admins: (city.admins ?? []).filter((item) => item.adminId !== assignment.adminId) });
      toast.success(`${admin?.name ?? 'Administrator'} removed from ${city.name}`);
    },
    [city, admins, apply]
  );

  // ---------------- checklist ----------------

  const handleToggleChecklistItem = useCallback(
    (item) => {
      apply({
        checklist: (city.checklist ?? []).map((entry) =>
          entry.id === item.id ? { ...entry, done: !entry.done, completedAt: entry.done ? null : new Date().toISOString() } : entry
        ),
      });
    },
    [city, apply]
  );

  // ---------------- render ----------------

  const breadcrumbLinks = [
    { name: 'Dashboard', href: paths.superAdminDashboard.root },
    { name: 'Cities & Zones', href: paths.superAdminDashboard.cities },
    { name: city?.name ?? 'Not found' },
  ];

  if (isLoading) {
    return (
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, minHeight: '70vh', display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="City Details" links={breadcrumbLinks} sx={{ mb: { xs: 3, md: 5 } }} />
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <LinearProgress sx={{ width: { xs: '100%', sm: 360 } }} />
        </Box>
      </Box>
    );
  }

  if (!city) {
    return (
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3 }}>
        <CustomBreadcrumbs heading="City Details" links={breadcrumbLinks} sx={{ mb: { xs: 3, md: 5 } }} />

        <EmptyContent filled title="City not found" sx={{ py: 10 }} />
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs heading="City Details" links={breadcrumbLinks} sx={{ mb: { xs: 3, md: 5 } }} />

        <CityDetailHeader city={city} country={country} onEdit={cityForm.onTrue} onLaunch={handleLaunch} onPause={handlePause} />

        <Card sx={{ mb: 3 }}>
          <CustomTabs value={tabs.value} onChange={tabs.onChange} sx={{ px: 2.5, overflowX: 'auto' }}>
            {TABS.map((tab) => (
              <Tab key={tab.value} value={tab.value} icon={<Iconify icon={tab.icon} width={20} />} iconPosition="start" label={tab.label} />
            ))}
          </CustomTabs>
        </Card>

        {tabs.value === 'overview' && (
          <CityOverviewTab city={city} country={country} onOpenChecklist={() => tabs.setValue('checklist')} onOpenZones={() => tabs.setValue('zones')} />
        )}

        {tabs.value === 'zones' && <CityZonesTab city={city} canManage={canManage} onSaveZone={handleSaveZone} onToggleZone={handleToggleZone} onRemoveZone={handleRemoveZone} />}

        {tabs.value === 'commission' && (
          <CityCommissionTaxTab city={city} country={country} canManage={canManage} onSaveCommission={handleSaveCommission} onSaveTax={handleSaveTax} />
        )}

        {tabs.value === 'seasonal' && <CitySeasonalTab city={city} canManage={canManage} onSaveRule={handleSaveRule} onRemoveRule={handleRemoveRule} />}

        {tabs.value === 'admins' && (
          <CityAdminsTab
            city={city}
            admins={admins}
            roleById={roleById}
            canManage={canManage}
            onAssignAdmin={handleAssignAdmin}
            onChangeScope={handleChangeScope}
            onRemoveAdmin={handleRemoveAdmin}
          />
        )}

        {tabs.value === 'checklist' && <CityChecklistTab city={city} country={country} canManage={canManage} onToggleItem={handleToggleChecklistItem} onLaunch={handleLaunch} />}
      </Box>

      <CityQuickForm
        open={cityForm.value}
        currentCity={city}
        countries={countries}
        existingNames={getCities()
          .filter((item) => item.id !== city.id)
          .map((item) => item.name)}
        onClose={cityForm.onFalse}
        onSave={handleSaveCity}
      />

      <ConfirmDialog
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        title={confirm?.title}
        content={confirm?.content}
        action={
          <Button
            variant="contained"
            color={confirm?.color || 'error'}
            onClick={() => {
              confirm.onConfirm();
              setConfirm(null);
            }}
          >
            {confirm?.actionLabel}
          </Button>
        }
      />
    </>
  );
};

export default CityDetailView;
