import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useParams, useRouter } from 'src/routes/hooks';

import { fPKR } from 'src/utils/currency';
import { initials, fShopDate, fShopDateTime } from 'src/utils/formatters';

import { Iconify } from 'src/components/iconify';
import { StatusChip, EmptyState, ErrorState, LoadingState } from 'src/components/shop/common';
import { useConfirm, DataTable, adminCardSx, AdminPageHeader } from 'src/components/shop/admin';

import { itemCount } from 'src/features/orders/order-actions';
import { useGetCustomerQuery, useUpdateCustomerMutation } from 'src/store/Reducer/shop-api';

function Metric({ label, value }) {
  return (
    <Box sx={{ textAlign: 'center', flex: '1 1 auto', px: 1 }}>
      <Typography variant="subtitle1" component="p" noWrap>
        {value}
      </Typography>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
    </Box>
  );
}

export function CustomerDetailsView() {
  const { id } = useParams();
  const router = useRouter();
  const { confirm, dialog } = useConfirm();
  const { data: customer, isLoading, isError, error, refetch } = useGetCustomerQuery(id);
  const [updateCustomer] = useUpdateCustomerMutation();

  if (isLoading) return <LoadingState label="Loading customer…" />;
  if (isError && error?.status === 404) return <EmptyState title="Customer not found" actionLabel="Back to customers" actionHref={paths.admin.customers.root} />;
  if (isError) return <ErrorState description={error?.message} onRetry={refetch} />;

  const blocked = customer.status === 'Blocked';
  const completed = customer.orders.filter((o) => o.status !== 'Cancelled');
  const avgOrder = completed.length ? customer.totalSpent / completed.length : 0;

  const toggleBlock = () =>
    confirm({
      title: blocked ? `Unblock ${customer.name}?` : `Block ${customer.name}?`,
      content: blocked ? 'They will be able to place orders again.' : 'Blocked customers cannot place new orders with this phone number.',
      confirmLabel: blocked ? 'Unblock' : 'Block customer',
      color: blocked ? 'primary' : 'error',
      successMessage: blocked ? 'Customer unblocked' : 'Customer blocked',
      onConfirm: () => updateCustomer({ id: customer.id, status: blocked ? 'Active' : 'Blocked' }),
    });

  return (
    <>
      <AdminPageHeader
        title={customer.name}
        subtitle={`Customer since ${fShopDate(customer.createdAt)}`}
        links={[{ name: 'Customers', href: paths.admin.customers.root }, { name: customer.name }]}
        actions={
          <Button
            variant="outlined"
            color={blocked ? 'primary' : 'error'}
            onClick={toggleBlock}
            startIcon={<Iconify icon={blocked ? 'solar:lock-unlocked-linear' : 'solar:forbidden-circle-linear'} />}
          >
            {blocked ? 'Unblock' : 'Block customer'}
          </Button>
        }
      />

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: '340px minmax(0, 1fr)' }, alignItems: 'start' }}>
        <Stack spacing={3}>
          <Card sx={{ ...adminCardSx, p: 3 }}>
            <Stack alignItems="center" spacing={1} sx={{ textAlign: 'center' }}>
              <Avatar sx={{ width: 72, height: 72, fontSize: 26, fontWeight: 700, bgcolor: 'primary.main', color: 'common.white' }}>{initials(customer.name)}</Avatar>
              <Typography variant="h6">{customer.name}</Typography>
              <StatusChip status={customer.status} />
            </Stack>
            <Stack direction="row" divider={<Divider orientation="vertical" flexItem />} sx={{ my: 3 }}>
              <Metric label="Orders" value={customer.orderCount} />
              <Metric label="Spent" value={fPKR(customer.totalSpent)} />
              <Metric label="Avg. order" value={fPKR(avgOrder)} />
            </Stack>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={1.25}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Iconify icon="solar:phone-linear" sx={{ color: 'text.secondary' }} />
                <Link href={`tel:${customer.phone}`} variant="body2">
                  {customer.phone}
                </Link>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Iconify icon="solar:letter-linear" sx={{ color: 'text.secondary' }} />
                <Typography variant="body2" noWrap>
                  {customer.email || 'No email'}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Iconify icon="solar:map-point-linear" sx={{ color: 'text.secondary' }} />
                <Typography variant="body2">{customer.city}</Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Iconify icon="solar:calendar-linear" sx={{ color: 'text.secondary' }} />
                <Typography variant="body2">Last order: {customer.lastOrderAt ? fShopDateTime(customer.lastOrderAt) : 'Never'}</Typography>
              </Stack>
            </Stack>
          </Card>

          <Card sx={{ ...adminCardSx, p: 3 }}>
            <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
              Addresses
            </Typography>
            <Stack spacing={1.5}>
              {customer.addresses.map((address) => (
                <Box key={address.id} sx={{ p: 2, borderRadius: 1.5, border: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography variant="subtitle2">{address.label}</Typography>
                    {address.isDefault && <Chip size="small" label="Default" color="primary" variant="soft" />}
                  </Stack>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {address.address}, {address.city}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Card>
        </Stack>

        <DataTable
          ariaLabel="Order history"
          rows={customer.orders}
          defaultOrderBy="createdAt"
          defaultOrder="desc"
          onRowClick={(o) => router.push(paths.admin.orders.details(o.id))}
          emptyTitle="No orders yet"
          toolbar={
            <Typography variant="h6" component="h2" sx={{ px: 3, pt: 2.5, pb: 1 }}>
              Order history
            </Typography>
          }
          columns={[
            { id: 'id', label: 'Order', render: (o) => <Typography variant="subtitle2">{o.id}</Typography> },
            { id: 'createdAt', label: 'Date', render: (o) => fShopDate(o.createdAt) },
            { id: 'items', label: 'Items', align: 'center', sortValue: itemCount, render: itemCount },
            { id: 'total', label: 'Total', align: 'right', render: (o) => fPKR(o.total) },
            { id: 'payment', label: 'Payment', sortValue: (o) => o.payment.status, render: (o) => <StatusChip status={o.payment.status} variant="outlined" /> },
            { id: 'status', label: 'Status', render: (o) => <StatusChip status={o.status} /> },
          ]}
          renderMobileRow={(o) => (
            <Stack direction="row" justifyContent="space-between">
              <Box>
                <Typography variant="subtitle2">{o.id}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {fShopDate(o.createdAt)} · {itemCount(o)} {itemCount(o) === 1 ? 'item' : 'items'}
                </Typography>
              </Box>
              <Stack alignItems="flex-end" spacing={0.5}>
                <Typography variant="subtitle2">{fPKR(o.total)}</Typography>
                <StatusChip status={o.status} />
              </Stack>
            </Stack>
          )}
        />
      </Box>
      {dialog}
    </>
  );
}
