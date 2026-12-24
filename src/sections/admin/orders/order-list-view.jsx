import dayjs from 'dayjs';
import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useDebounce } from 'src/hooks/use-debounce';

import { fPKR } from 'src/utils/currency';
import { exportToCsv } from 'src/utils/export-csv';
import { ORDER_STATUSES, PAYMENT_METHODS } from 'src/utils/constants';
import { fShopDate, normalizePhone, fShopDateTime } from 'src/utils/formatters';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { StatusChip } from 'src/components/shop/common';
import { DataTable, RowActions, StatusTabs, TableToolbar, AdminPageHeader } from 'src/components/shop/admin';

import { itemCount, getOrderActions } from 'src/features/orders/order-actions';
import { useGetOrdersQuery, useUpdateOrderStatusMutation } from 'src/store/Reducer/shop-api';

const ALL = 'all';

const DATE_RANGES = [
  { value: 'today', label: 'Today', days: 0 },
  { value: '7', label: 'Last 7 days', days: 7 },
  { value: '30', label: 'Last 30 days', days: 30 },
  { value: '90', label: 'Last 90 days', days: 90 },
];

const inRange = (order, range) => {
  if (range === ALL) return true;
  const { days } = DATE_RANGES.find((r) => r.value === range);
  const start = days === 0 ? dayjs().startOf('day') : dayjs().subtract(days, 'day');
  return dayjs(order.createdAt).isAfter(start);
};

const matchesOrder = (order, term) => {
  if (!term) return true;
  const q = term.toLowerCase();
  return (
    order.id.toLowerCase().includes(q) ||
    order.customer.name.toLowerCase().includes(q) ||
    order.shipping.city.toLowerCase().includes(q) ||
    (normalizePhone(q).length > 3 && normalizePhone(order.customer.phone).includes(normalizePhone(q)))
  );
};

export function OrderListView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState(searchParams.get('status') ?? ALL);
  const [search, setSearch] = useState('');
  const [payment, setPayment] = useState(ALL);
  const [range, setRange] = useState(ALL);
  const debouncedSearch = useDebounce(search, 250);

  const query = useGetOrdersQuery();
  const [updateStatus] = useUpdateOrderStatusMutation();

  const baseFiltered = useMemo(
    () => (query.data ?? []).filter((o) => (payment === ALL || o.payment.method === payment) && inRange(o, range) && matchesOrder(o, debouncedSearch.trim())),
    [query.data, payment, range, debouncedSearch]
  );
  const rows = useMemo(() => (status === ALL ? baseFiltered : baseFiltered.filter((o) => o.status === status)), [baseFiltered, status]);

  const tabs = [ALL, ...ORDER_STATUSES].map((value) => ({
    value,
    label: value === ALL ? 'All' : value,
    count: value === ALL ? baseFiltered.length : baseFiltered.filter((o) => o.status === value).length,
  }));

  const canReset = !!search || payment !== ALL || range !== ALL;
  const reset = () => {
    setSearch('');
    setPayment(ALL);
    setRange(ALL);
  };

  const changeStatus = async (order, action) => {
    const result = await updateStatus({ id: order.id, status: action.status });
    if (result.error) toast.error(result.error.message);
    else toast.success(`${order.id}: ${action.status}`);
  };

  const handleExport = () =>
    exportToCsv(
      `orders-${dayjs().format('YYYY-MM-DD')}`,
      [
        { label: 'Order ID', value: (o) => o.id },
        { label: 'Date', value: (o) => fShopDateTime(o.createdAt) },
        { label: 'Customer', value: (o) => o.customer.name },
        { label: 'Phone', value: (o) => o.customer.phone },
        { label: 'City', value: (o) => o.shipping.city },
        { label: 'Items', value: (o) => itemCount(o) },
        { label: 'Subtotal', value: (o) => o.subtotal },
        { label: 'Discount', value: (o) => o.discount },
        { label: 'Shipping', value: (o) => o.shippingFee },
        { label: 'Total', value: (o) => o.total },
        { label: 'Payment', value: (o) => o.payment.method },
        { label: 'Payment Status', value: (o) => o.payment.status },
        { label: 'Status', value: (o) => o.status },
      ],
      rows
    );

  const actionsFor = (order) => [
    { label: 'View details', icon: 'solar:eye-linear', href: paths.admin.orders.details(order.id) },
    ...getOrderActions(order.status).map((action) => ({
      label: action.label,
      icon: action.icon,
      color: action.key === 'cancel' ? 'error' : undefined,
      onClick: () => changeStatus(order, action),
    })),
    { label: 'Print invoice', icon: 'solar:printer-linear', href: `${paths.admin.orders.details(order.id)}?print=1` },
  ];

  const columns = [
    { id: 'id', label: 'Order ID', sortValue: (o) => Number(o.id.replace(/\D/g, '')), render: (o) => <Typography variant="subtitle2">{o.id}</Typography> },
    {
      id: 'customer',
      label: 'Customer',
      sortValue: (o) => o.customer.name,
      render: (o) => (
        <Box>
          <Typography variant="body2">{o.customer.name}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {o.customer.phone} · {o.shipping.city}
          </Typography>
        </Box>
      ),
    },
    { id: 'items', label: 'Items', align: 'center', sortValue: itemCount, render: itemCount },
    { id: 'total', label: 'Amount', align: 'right', render: (o) => <Typography variant="subtitle2">{fPKR(o.total)}</Typography> },
    {
      id: 'payment',
      label: 'Payment',
      sortValue: (o) => o.payment.method,
      render: (o) => (
        <Stack spacing={0.5} alignItems="flex-start">
          <Typography variant="body2">{o.payment.method === 'COD' ? 'Cash on Delivery' : 'Online'}</Typography>
          <StatusChip status={o.payment.status} variant="outlined" />
        </Stack>
      ),
    },
    { id: 'createdAt', label: 'Date', render: (o) => fShopDateTime(o.createdAt) },
    { id: 'status', label: 'Status', render: (o) => <StatusChip status={o.status} /> },
    { id: 'actions', label: '', sortable: false, align: 'right', render: (o) => <RowActions label={`Actions for order ${o.id}`} actions={actionsFor(o)} /> },
  ];

  return (
    <>
      <AdminPageHeader
        title="Orders"
        subtitle="Track, confirm and ship customer orders"
        links={[{ name: 'Orders' }]}
        actions={
          <Button variant="outlined" color="inherit" onClick={handleExport} disabled={!rows.length} startIcon={<Iconify icon="solar:export-linear" />}>
            Export CSV
          </Button>
        }
      />

      <DataTable
        ariaLabel="Orders"
        columns={columns}
        rows={rows}
        loading={query.isLoading}
        error={query.error}
        onRetry={query.refetch}
        defaultOrderBy="createdAt"
        defaultOrder="desc"
        resetKey={`${status}|${payment}|${range}|${debouncedSearch}`}
        onRowClick={(o) => router.push(paths.admin.orders.details(o.id))}
        emptyTitle={canReset || status !== ALL ? 'No orders match your filters' : 'No orders yet'}
        emptyAction={canReset ? { actionLabel: 'Clear filters', onAction: reset } : undefined}
        toolbar={
          <>
            <StatusTabs value={status} onChange={setStatus} options={tabs} />
            <TableToolbar
              search={search}
              onSearch={setSearch}
              searchPlaceholder="Search order ID, customer, phone or city…"
              canReset={canReset}
              onReset={reset}
              filters={[
                { id: 'payment', label: 'Payment', value: payment, onChange: setPayment, options: PAYMENT_METHODS },
                { id: 'date', label: 'Date', value: range, onChange: setRange, options: DATE_RANGES, minWidth: 160 },
              ]}
            />
          </>
        }
        renderMobileRow={(o) => (
          <Stack direction="row" justifyContent="space-between" spacing={1}>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2">
                {o.id} · {o.customer.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                {itemCount(o)} {itemCount(o) === 1 ? 'item' : 'items'} · {o.payment.method} · {fShopDate(o.createdAt)}
              </Typography>
            </Box>
            <Stack alignItems="flex-end" spacing={0.5} sx={{ flexShrink: 0 }}>
              <Typography variant="subtitle2">{fPKR(o.total)}</Typography>
              <StatusChip status={o.status} />
            </Stack>
          </Stack>
        )}
      />
    </>
  );
}
