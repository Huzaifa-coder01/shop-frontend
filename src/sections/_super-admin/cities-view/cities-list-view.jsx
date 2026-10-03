import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import Grid from '@mui/material/Unstable_Grid2';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomTabs } from 'src/components/custom-tabs';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';
import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import { useTabs } from 'src/hooks/use-tabs';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { CITIES_FILTER_FIELDS, DEFAULT_DENSE, DEFAULT_FILTERS, ENABLE_SORTING, SHOW_DENSE_TOGGLE, TABLE_HEAD, getEffectiveCityStatus, trend } from './cities-config';
import { CitiesTableRow } from './cities-table-row';
import { CitiesCountriesTab } from './components/cities-countries-tab';
import { CitiesCoverageMapTab } from './components/cities-coverage-map-tab';
import { CityQuickForm } from './components/city-quick-form';
import { CountryQuickForm } from './components/country-quick-form';
import { CHECKLIST_TEMPLATE, getCities, getCountries, getReadiness, saveCities, saveCountries, CITIES_PREVIOUS_PERIOD } from './mocks/mock-cities';

// ----------------------------------------------------------------------

const EMPTY_COMMISSION = { stays: null, cars: null, combo: null, serviceFeePct: 4, bookingFee: 2, cancellationFeePct: 10 };

const EMPTY_PERFORMANCE = { gmv: 0, bookings: 0, attachRate: 0, commission: 0, activeDrivers: 0, activeListings: 0 };

function matchesFilters(city, country, filterState) {
  if (filterState.status !== 'all' && getEffectiveCityStatus(city, country) !== filterState.status) return false;

  if (filterState.country !== 'all' && city.countryId !== filterState.country) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${city.name} ${city.region || ''} ${country?.name || ''}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Cities & Zones. State lives here and is mirrored into the mock store so
// the detail page and dashboard stay in step. No cities API exists yet —
// the store functions are the seam to swap for real calls.
// ----------------------------------------------------------------------

export function CitiesListView() {
  const router = useRouter();
  const tabs = useTabs('cities');

  const table = useTable({ defaultOrderBy: 'name', defaultOrder: 'asc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [cities, setCities] = useState(getCities);
  const [countries, setCountries] = useState(getCountries);
  const [isLoading, setIsLoading] = useState(true);

  const cityForm = useBoolean();
  const countryForm = useBoolean();
  const [editingCity, setEditingCity] = useState(null);
  const [editingCountry, setEditingCountry] = useState(null);
  const [confirm, setConfirm] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    saveCities(cities);
  }, [cities]);

  useEffect(() => {
    saveCountries(countries);
  }, [countries]);

  const countryById = useMemo(() => Object.fromEntries(countries.map((country) => [country.id, country])), [countries]);

  // ---------------- filters ----------------

  const handleFilterChange = useCallback(
    (key, value) => {
      filters.setField(key, value);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleRemoveFilter = useCallback(
    (key) => {
      filters.setField(key, DEFAULT_FILTERS[key]);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleResetFilters = useCallback(() => {
    filters.onResetState();
    table.onResetPage();
  }, [filters, table]);

  const filteredData = useMemo(() => cities.filter((city) => matchesFilters(city, countryById[city.countryId], filters.state)), [cities, countryById, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const statusCounts = useMemo(() => {
    const counts = {};
    cities.forEach((city) => {
      const status = getEffectiveCityStatus(city, countryById[city.countryId]);
      counts[status] = (counts[status] || 0) + 1;
    });
    return counts;
  }, [cities, countryById]);

  const getStatusCount = useCallback((value) => (value === 'all' ? cities.length : statusCounts[value] || 0), [cities, statusCounts]);

  const statusFilterField = useMemo(() => CITIES_FILTER_FIELDS.find((field) => field.key === 'status'), []);

  const toolbarFilterFields = useMemo(
    () =>
      CITIES_FILTER_FIELDS.filter((field) => field.key !== 'status').map((field) =>
        field.key === 'country'
          ? { ...field, options: [{ value: 'all', label: 'All Countries' }, ...countries.map((country) => ({ value: country.id, label: country.name }))] }
          : field
      ),
    [countries]
  );

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key !== 'search' && value !== 'all') list.push({ ...field, value, isActive: true });
    });

    return list;
  }, [filters.state, toolbarFilterFields]);

  // ---------------- stats ----------------

  const liveCities = useMemo(() => cities.filter((city) => getEffectiveCityStatus(city, countryById[city.countryId]) === 'Live'), [cities, countryById]);

  const plannedCount = useMemo(() => cities.filter((city) => city.status === 'Planned').length, [cities]);

  const zoneCount = useMemo(() => cities.reduce((sum, city) => sum + (city.zones?.length ?? 0), 0), [cities]);

  const liveCountries = countries.filter((country) => country.status === 'Live').length;

  // ---------------- city actions ----------------

  const handleViewRow = useCallback((city) => router.push(paths.superAdminDashboard.cityDetails(city.id)), [router]);

  const handleAddCity = useCallback(() => {
    setEditingCity(null);
    cityForm.onTrue();
  }, [cityForm]);

  const handleEditRow = useCallback(
    (city) => {
      setEditingCity(city);
      cityForm.onTrue();
    },
    [cityForm]
  );

  const handleSaveCity = useCallback(
    (data, { isEdit, currentCity }) => {
      if (isEdit) {
        setCities((prev) => prev.map((city) => (city.id === currentCity.id ? { ...city, ...data } : city)));
        toast.success(`${data.name} updated`);
        return;
      }

      const newCity = {
        ...data,
        id: `CITY-${data.name.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-4)}`,
        status: 'Planned',
        launchedAt: null,
        commission: EMPTY_COMMISSION,
        tax: {
          vatRate: countryById[data.countryId]?.defaultVatRate ?? 0,
          tourismLevyPct: 0,
          withholdingTaxPct: 0,
          taxRegistrationId: '',
          invoicePrefix: `KMB-${data.name.slice(0, 3).toUpperCase()}`,
          regulator: countryById[data.countryId]?.regulator ?? '',
          licenseNumber: '',
          licenseExpiresAt: null,
          eInvoicing: false,
        },
        zones: [],
        admins: [],
        seasonalRules: [],
        performance: EMPTY_PERFORMANCE,
        checklist: CHECKLIST_TEMPLATE.map((item) => ({ ...item, done: false, completedAt: null })),
      };

      setCities((prev) => [newCity, ...prev]);
      toast.success(`${newCity.name} added as Planned — work the checklist before launching`);
    },
    [countryById]
  );

  const handleLaunchRow = useCallback(
    (city) => {
      const country = countryById[city.countryId];

      if (country?.status !== 'Live') {
        toast.error(`${country?.name} is ${country?.status.toLowerCase()} — launch the country first`);
        return;
      }

      const readiness = getReadiness(city);
      const outstanding = (city.checklist ?? []).filter((item) => !item.done).length;
      const isResume = city.status === 'Paused';

      const applyLaunch = () => {
        setCities((prev) =>
          prev.map((item) => (item.id === city.id ? { ...item, status: 'Live', launchedAt: item.launchedAt ?? new Date().toISOString(), pausedAt: null, pauseReason: null } : item))
        );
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
    },
    [countryById]
  );

  const handlePauseRow = useCallback((city) => {
    setConfirm({
      title: `Pause ${city.name}?`,
      content: 'New bookings stop straight away. Existing bookings are unaffected and you can resume at any time.',
      actionLabel: 'Pause city',
      color: 'warning',
      onConfirm: () => {
        setCities((prev) =>
          prev.map((item) => (item.id === city.id ? { ...item, status: 'Paused', pausedAt: new Date().toISOString(), pauseReason: 'Paused manually from Cities & Zones.' } : item))
        );
        toast.success(`${city.name} paused`);
      },
    });
  }, []);

  // ---------------- country actions ----------------

  const handleAddCountry = useCallback(() => {
    setEditingCountry(null);
    countryForm.onTrue();
  }, [countryForm]);

  const handleEditCountry = useCallback(
    (country) => {
      setEditingCountry(country);
      countryForm.onTrue();
    },
    [countryForm]
  );

  const handleSaveCountry = useCallback((data, { isEdit, currentCountry }) => {
    if (isEdit) {
      setCountries((prev) => prev.map((country) => (country.id === currentCountry.id ? { ...country, ...data } : country)));
      toast.success(`${data.name} updated`);
      return;
    }

    const newCountry = { ...data, id: `CN-${data.code}`, status: 'Planned', launchedAt: null };
    setCountries((prev) => [...prev, newCountry]);
    toast.success(`${newCountry.name} added as Planned`);
  }, []);

  const handleToggleCountry = useCallback(
    (country) => {
      const isPaused = country.status === 'Paused';
      const affected = cities.filter((city) => city.countryId === country.id).length;

      if (isPaused) {
        setCountries((prev) => prev.map((item) => (item.id === country.id ? { ...item, status: 'Live', launchedAt: item.launchedAt ?? new Date().toISOString() } : item)));
        toast.success(`${country.name} resumed — its cities follow their own status again`);
        return;
      }

      setConfirm({
        title: `Pause ${country.name}?`,
        content: `Every city in this country stops taking bookings — ${affected} city${affected === 1 ? '' : 'ies'} affected.`,
        actionLabel: 'Pause country',
        color: 'warning',
        onConfirm: () => {
          setCountries((prev) => prev.map((item) => (item.id === country.id ? { ...item, status: 'Paused' } : item)));
          toast.success(`${country.name} paused`);
        },
      });
    },
    [cities]
  );

  // ---------------- render ----------------

  const TABS = [
    { value: 'cities', label: 'Cities', icon: 'solar:city-bold' },
    { value: 'countries', label: 'Countries', icon: 'solar:global-bold' },
    { value: 'coverage', label: 'Coverage Map', icon: 'solar:map-point-bold' },
  ];

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Cities & Zones"
          links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Cities & Zones' }]}
          action={
            <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleAddCity}>
              Add City
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard
              item={{
                title: 'Live Cities',
                percent: trend(liveCities.length, CITIES_PREVIOUS_PERIOD.liveCities),
                total: liveCities.length,
                icon: 'solar:city-bold',
                color: 'success',
              }}
            />
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard
              item={{
                title: 'Live Countries',
                percent: trend(liveCountries, CITIES_PREVIOUS_PERIOD.liveCountries),
                total: liveCountries,
                icon: 'solar:global-bold',
                color: 'primary',
              }}
            />
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard item={{ title: 'Zones Drawn', percent: trend(zoneCount, CITIES_PREVIOUS_PERIOD.zones), total: zoneCount, icon: 'solar:map-point-bold', color: 'info' }} />
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <AppKpiCard
              item={{ title: 'In Launch', percent: trend(plannedCount, CITIES_PREVIOUS_PERIOD.planned), total: plannedCount, icon: 'solar:rocket-bold', color: 'warning' }}
            />
          </Grid>
        </Grid>

        <Card sx={{ mb: 3 }}>
          <CustomTabs value={tabs.value} onChange={tabs.onChange} sx={{ px: 2.5, overflowX: 'auto' }}>
            {TABS.map((tab) => (
              <Tab key={tab.value} value={tab.value} icon={<Iconify icon={tab.icon} width={20} />} iconPosition="start" label={tab.label} />
            ))}
          </CustomTabs>
        </Card>

        {tabs.value === 'cities' && (
          <Card>
            <StatusTabsFilterWrapper filterField={statusFilterField} value={filters.state.status} onChange={handleFilterChange} getCount={getStatusCount} />

            <FlexibleTableToolbar filterFields={toolbarFilterFields} filterValues={filters.state} onFilterChange={handleFilterChange} />

            {filters.canReset && (
              <FlexibleTableFiltersResult
                activeFilters={activeFilters}
                totalResults={totalRecords}
                onResetFilters={handleResetFilters}
                onRemoveFilter={handleRemoveFilter}
                sx={{ p: 2.5, pt: 0 }}
              />
            )}

            <Box sx={{ position: 'relative' }}>
              {isLoading && <LinearProgress sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }} />}

              <Scrollbar>
                <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1400 }}>
                  <TableHeadCustom
                    order={table.order}
                    orderBy={table.orderBy}
                    headLabel={TABLE_HEAD}
                    rowCount={paginatedData.length}
                    onSort={ENABLE_SORTING ? table.onSort : undefined}
                  />

                  <TableBody>
                    {!isLoading &&
                      paginatedData.map((row, index) => (
                        <CitiesTableRow
                          key={row.id}
                          row={row}
                          country={countryById[row.countryId]}
                          serialNumber={table.page * table.rowsPerPage + index + 1}
                          onViewRow={() => handleViewRow(row)}
                          onEditRow={() => handleEditRow(row)}
                          onLaunchRow={() => handleLaunchRow(row)}
                          onPauseRow={() => handlePauseRow(row)}
                        />
                      ))}

                    {isLoading && <TableEmptyRows height={table.dense ? 56 : 76} emptyRows={table.rowsPerPage} />}

                    <TableNoData notFound={!isLoading && paginatedData.length === 0} />
                  </TableBody>
                </Table>
              </Scrollbar>
            </Box>

            <TablePaginationCustom
              page={table.page}
              dense={table.dense}
              count={totalRecords}
              rowsPerPage={table.rowsPerPage}
              onPageChange={table.onChangePage}
              onChangeDense={SHOW_DENSE_TOGGLE ? table.onChangeDense : undefined}
              onRowsPerPageChange={table.onChangeRowsPerPage}
            />
          </Card>
        )}

        {tabs.value === 'countries' && (
          <CitiesCountriesTab countries={countries} cities={cities} onAddCountry={handleAddCountry} onEditCountry={handleEditCountry} onToggleCountry={handleToggleCountry} />
        )}

        {tabs.value === 'coverage' && <CitiesCoverageMapTab cities={cities} countryById={countryById} onSelectCity={handleViewRow} />}
      </Box>

      <CityQuickForm
        open={cityForm.value}
        currentCity={editingCity}
        countries={countries}
        existingNames={cities.filter((city) => city.id !== editingCity?.id).map((city) => city.name)}
        onClose={cityForm.onFalse}
        onSave={handleSaveCity}
      />

      <CountryQuickForm
        open={countryForm.value}
        currentCountry={editingCountry}
        existingCodes={countries.filter((country) => country.id !== editingCountry?.id).map((country) => country.code)}
        onClose={countryForm.onFalse}
        onSave={handleSaveCountry}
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
}
