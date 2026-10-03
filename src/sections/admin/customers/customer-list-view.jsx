import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useDebounce } from 'src/hooks/use-debounce';

import { fPKR } from 'src/utils/currency';
import { exportToCsv } from 'src/utils/export-csv';
import { initials, fShopDate, normalizePhone } from 'src/utils/formatters';
import { CUSTOMER_STATUSES, PAKISTAN_CITIES } from 'src/utils/constants';

import { Iconify } from 'src/components/iconify';
import { StatusChip } from 'src/components/shop/common';
import { KpiGrid, DataTable, TableToolbar, AdminPageHeader } from 'src/components/shop/admin';

import { useGetCustomersQuery, useGetCustomerSummaryQuery } from 'src/store/Reducer/shop-api';

const ALL = 'all';

export function CustomerListView() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const debouncedSearch = useDebounce(search, 250);
  const query = useGetCustomersQuery();
  const customers = useMemo(() => query.data ?? [], [query.data]);
  const { data: summary, isLoading: summaryLoading } = useGetCustomerSummaryQuery();

  const rows = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return customers.filter(
      (c) =>
        (city === ALL || c.city === city) &&
        (status === ALL || c.status === status) &&
        (!q || c.name.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q) || (normalizePhone(q).length > 3 && normalizePhone(c.phone).includes(normalizePhone(q))))
    );
  }, [customers, city, status, debouncedSearch]);

  const cities = useMemo(() => [...new Set([...PAKISTAN_CITIES, ...customers.map((c) => c.city)])].sort(), [customers]);

  const canReset = !!search || city !== ALL || status !== ALL;
  const reset = () => {
    setSearch('');
    setCity(ALL);
    setStatus(ALL);
  };

  const columns = [
    {
      id: 'name',
      label: 'Name',
      render: (c) => (
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar sx={{ width: 36, height: 36, fontSize: 13, fontWeight: 700, bgcolor: 'primary.lighter', color: 'primary.dark' }}>{initials(c.name)}</Avatar>
          <Typography variant="subtitle2">{c.name}</Typography>
        </Stack>
      ),
    },
    { id: 'phone', label: 'Phone' },
    { id: 'email', label: 'Email', render: (c) => c.email || '—' },
    { id: 'city', label: 'City' },
    { id: 'orderCount', label: 'Orders', align: 'center' },
    { id: 'totalSpent', label: 'Total Spent', align: 'right', render: (c) => <Typography variant="subtitle2">{fPKR(c.totalSpent)}</Typography> },
    { id: 'lastOrderAt', label: 'Last Order', render: (c) => (c.lastOrderAt ? fShopDate(c.lastOrderAt) : 'Never') },
    { id: 'status', label: 'Status', render: (c) => <StatusChip status={c.status} /> },
  ];

  return (
    <>
      <AdminPageHeader
        title="Customers"
        subtitle="Everyone who has ordered from your store"
        links={[{ name: 'Customers' }]}
        actions={
          <Button
            variant="outlined"
            color="inherit"
            disabled={!rows.length}
            startIcon={<Iconify icon="solar:export-bold" />}
            onClick={() =>
              exportToCsv(
                'customers',
                [
                  { label: 'Name', value: (c) => c.name },
                  { label: 'Phone', value: (c) => c.phone },
                  { label: 'Email', value: (c) => c.email },
                  { label: 'City', value: (c) => c.city },
                  { label: 'Orders', value: (c) => c.orderCount },
                  { label: 'Total Spent', value: (c) => c.totalSpent },
                  { label: 'Last Order', value: (c) => (c.lastOrderAt ? fShopDate(c.lastOrderAt) : '') },
                  { label: 'Status', value: (c) => c.status },
                ],
                rows
              )
            }
          >
            Export CSV
          </Button>
        }
      />

      <KpiGrid
        columns={4}
        loading={summaryLoading}
        sx={{ mb: 3 }}
        items={[
          { title: 'Total customers', total: summary?.total, percent: summary?.totalChange, icon: 'solar:users-group-rounded-bold-duotone', color: 'primary' },
          { title: 'Repeat customers', total: summary?.repeat, percent: summary?.repeatChange, icon: 'solar:restart-bold-duotone', color: 'success' },
          { title: 'New this month', total: summary?.newThisMonth, percent: summary?.newThisMonthChange, icon: 'solar:user-plus-bold-duotone', color: 'info' },
          {
            title: 'Average lifetime spend',
            display: fPKR(summary?.averageSpend),
            percent: summary?.averageSpendChange,
            icon: 'solar:wallet-money-bold-duotone',
            color: 'secondary',
          },
        ]}
      />

      <DataTable
        ariaLabel="Customers"
        columns={columns}
        rows={rows}
        loading={query.isLoading}
        error={query.error}
        onRetry={query.refetch}
        defaultOrderBy="totalSpent"
        defaultOrder="desc"
        resetKey={`${city}|${status}|${debouncedSearch}`}
        onRowClick={(c) => router.push(paths.admin.customers.details(c.id))}
        emptyTitle={canReset ? 'No customers match your filters' : 'No customers yet'}
        emptyAction={canReset ? { actionLabel: 'Clear filters', onAction: reset } : undefined}
        toolbar={
          <TableToolbar
            search={search}
            onSearch={setSearch}
            searchPlaceholder="Search name, phone or email…"
            canReset={canReset}
            onReset={reset}
            filters={[
              { id: 'city', label: 'City', value: city, onChange: setCity, options: cities, minWidth: 150 },
              { id: 'status', label: 'Status', value: status, onChange: setStatus, options: CUSTOMER_STATUSES },
            ]}
          />
        }
        renderMobileRow={(c) => (
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar sx={{ bgcolor: 'primary.lighter', color: 'primary.dark', fontWeight: 700 }}>{initials(c.name)}</Avatar>
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography variant="subtitle2" noWrap>
                {c.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {c.phone} · {c.city} · {c.orderCount} orders
              </Typography>
            </Box>
            <Stack alignItems="flex-end" spacing={0.5}>
              <Typography variant="subtitle2">{fPKR(c.totalSpent)}</Typography>
              <StatusChip status={c.status} />
            </Stack>
          </Stack>
        )}
      />
    </>
  );
}
