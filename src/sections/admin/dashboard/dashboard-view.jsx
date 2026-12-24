import dayjs from 'dayjs';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { fPKR } from 'src/utils/currency';
import { initials, fShopDateTime } from 'src/utils/formatters';

import { Iconify } from 'src/components/iconify';
import { StatusChip, ErrorState, ProductMedia } from 'src/components/shop/common';
import { BarList, KpiGrid, ChartCard, DataTable, SeriesTable, adminCardSx, TrendAreaChart } from 'src/components/shop/admin';

import { useAdminSession } from 'src/features/admin/use-admin-session';
import { useGetMessagesQuery, useGetDashboardQuery, useMarkMessageReadMutation } from 'src/store/Reducer/shop-api';

const QUICK_ACTIONS = [
  { label: 'Add Product', icon: 'solar:add-square-linear', href: paths.admin.products.new },
  { label: 'Update Banner', icon: 'solar:gallery-wide-linear', href: paths.admin.banners },
  { label: 'Manage Collections', icon: 'solar:bookmark-square-linear', href: paths.admin.collections },
  { label: 'Add Coupon', icon: 'solar:ticket-sale-linear', href: paths.admin.coupons },
  { label: 'Edit Homepage', icon: 'solar:monitor-smartphone-linear', href: paths.admin.homepage },
  { label: 'View Orders', icon: 'solar:cart-large-2-linear', href: paths.admin.orders.root },
];

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

function SectionCard({ title, action, children, sx }) {
  return (
    <Card sx={{ ...adminCardSx, height: 1, ...sx }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: { xs: 2, md: 3 }, pt: 2.5, pb: 1.5 }}>
        <Typography variant="h6" component="h2">
          {title}
        </Typography>
        {action}
      </Stack>
      {children}
    </Card>
  );
}

const viewAll = (href) => (
  <Button component={RouterLink} href={href} size="small" color="primary" endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}>
    View all
  </Button>
);

export function DashboardView() {
  const router = useRouter();
  const { user } = useAdminSession();
  const { data, isLoading, isError, error, refetch } = useGetDashboardQuery();
  const { data: messages = [] } = useGetMessagesQuery();
  const [markRead] = useMarkMessageReadMutation();

  if (isError) return <ErrorState title="Failed to load dashboard" description={error?.message} onRetry={refetch} />;

  const kpis = data?.kpis ?? {};
  const displayName = user?.basicInfo?.name ?? 'there';

  const kpiItems = [
    {
      title: 'Total Sales',
      display: fPKR(kpis.totalSales),
      percent: kpis.salesChange,
      icon: 'solar:wallet-money-linear',
      color: 'primary',
      href: paths.admin.reports,
      moduleLabel: 'Reports',
    },
    {
      title: 'Total Orders',
      total: kpis.totalOrders,
      percent: kpis.ordersChange,
      icon: 'solar:cart-large-2-linear',
      color: 'info',
      href: paths.admin.orders.root,
      moduleLabel: 'Orders',
    },
    {
      title: 'Total Products',
      total: kpis.totalProducts,
      percent: kpis.productsChange,
      icon: 'solar:bag-4-linear',
      color: 'secondary',
      href: paths.admin.products.root,
      moduleLabel: 'Products',
    },
    {
      title: 'Total Customers',
      total: kpis.totalCustomers,
      percent: kpis.customersChange,
      icon: 'solar:users-group-rounded-linear',
      color: 'success',
      href: paths.admin.customers.root,
      moduleLabel: 'Customers',
    },
    {
      title: 'Pending Orders',
      total: kpis.pendingOrders,
      percent: kpis.pendingChange,
      lowerIsBetter: true,
      icon: 'solar:clock-circle-linear',
      color: 'warning',
      href: `${paths.admin.orders.root}?status=Pending`,
      moduleLabel: 'Pending orders',
    },
    {
      title: 'Low Stock Items',
      total: kpis.lowStock,
      percent: kpis.lowStockChange,
      lowerIsBetter: true,
      icon: 'solar:box-linear',
      color: 'error',
      href: `${paths.admin.products.root}?status=Low Stock`,
      moduleLabel: 'Low stock',
    },
  ];

  const orderColumns = [
    { id: 'id', label: 'Order', render: (o) => <Typography variant="subtitle2">{o.id}</Typography> },
    { id: 'customer', label: 'Customer', sortValue: (o) => o.customer.name, render: (o) => o.customer.name },
    { id: 'total', label: 'Amount', align: 'right', render: (o) => fPKR(o.total) },
    { id: 'status', label: 'Status', render: (o) => <StatusChip status={o.status} /> },
    { id: 'createdAt', label: 'Date', render: (o) => dayjs(o.createdAt).format('DD MMM, h:mm A') },
  ];

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2} sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1">
            {greeting()}, {displayName}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {dayjs().format('dddd, D MMMM YYYY')}
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button component={RouterLink} href={paths.shop.root} target="_blank" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:shop-2-linear" />}>
            View Store
          </Button>
          <Button component={RouterLink} href={paths.admin.products.new} variant="contained" color="primary" startIcon={<Iconify icon="mingcute:add-line" />}>
            Add Product
          </Button>
        </Stack>
      </Stack>

      <KpiGrid items={kpiItems} loading={isLoading} sx={{ mb: 3 }} />

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(12, 1fr)' } }}>
        <Box sx={{ gridColumn: { lg: 'span 8' } }}>
          <ChartCard
            title="Sales Overview"
            subtitle="Revenue from completed and in-progress orders, last 6 months"
            table={<SeriesTable rows={(data?.salesByMonth ?? []).map((m) => ({ label: m.label, value: m.revenue }))} labelHeader="Month" valueHeader="Revenue" format={fPKR} />}
          >
            {data && <TrendAreaChart data={data.salesByMonth.map((m) => ({ label: m.label, value: m.revenue }))} />}
          </ChartCard>
        </Box>

        <Box sx={{ gridColumn: { lg: 'span 4' } }}>
          <SectionCard title="Quick actions">
            <Box
              sx={{
                display: 'grid',
                columnGap: 1,
                gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))', lg: 'minmax(0, 1fr)' },
                px: { xs: 1, md: 2 },
                pb: 2,
              }}
            >
              {QUICK_ACTIONS.map((action) => (
                <ButtonBase
                  key={action.label}
                  component={RouterLink}
                  href={action.href}
                  sx={{
                    px: 1,
                    gap: 1.5,
                    minHeight: 52,
                    borderRadius: 1.5,
                    justifyContent: 'flex-start',
                    transition: (theme) => theme.transitions.create('background-color'),
                    '&:hover, &:focus-visible': { bgcolor: 'background.neutral' },
                  }}
                >
                  <Iconify icon={action.icon} width={22} sx={{ flexShrink: 0, color: 'primary.main' }} />
                  <Typography variant="subtitle2" sx={{ textAlign: 'left' }}>
                    {action.label}
                  </Typography>
                </ButtonBase>
              ))}
            </Box>
          </SectionCard>
        </Box>

        <Box sx={{ gridColumn: { lg: 'span 8' } }}>
          <DataTable
            ariaLabel="Recent orders"
            columns={orderColumns}
            rows={data?.recentOrders ?? []}
            loading={isLoading}
            defaultOrderBy="createdAt"
            defaultOrder="desc"
            onRowClick={(o) => router.push(paths.admin.orders.details(o.id))}
            emptyTitle="No orders yet"
            toolbar={
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: { xs: 2, md: 3 }, pt: 2.5, pb: 1 }}>
                <Typography variant="h6" component="h2">
                  Recent Orders
                </Typography>
                {viewAll(paths.admin.orders.root)}
              </Stack>
            }
            renderMobileRow={(o) => (
              <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
                <Box>
                  <Typography variant="subtitle2">
                    {o.id} · {o.customer.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {fShopDateTime(o.createdAt)}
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

        <Box sx={{ gridColumn: { lg: 'span 4' } }}>
          <ChartCard
            title="Top Selling Collections"
            subtitle="By revenue, all time"
            table={
              <SeriesTable rows={(data?.topCollections ?? []).map((c) => ({ label: c.name, value: c.revenue }))} labelHeader="Collection" valueHeader="Revenue" format={fPKR} />
            }
          >
            <BarList items={(data?.topCollections ?? []).map((c) => ({ label: c.name, value: c.revenue }))} />
          </ChartCard>
        </Box>

        <Box sx={{ gridColumn: { lg: 'span 6' } }}>
          <SectionCard title="Low Stock Products" action={viewAll(`${paths.admin.products.root}?status=Low Stock`)}>
            <Stack divider={<Divider />} sx={{ px: { xs: 2, md: 3 }, pb: 2 }}>
              {(data?.lowStockProducts ?? []).map((product) => (
                <Stack key={product.id} direction="row" alignItems="center" spacing={2} sx={{ py: 1.25 }}>
                  <ProductMedia product={product} ratio="1 / 1" sx={{ width: 44, borderRadius: 1, flexShrink: 0 }} />
                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Link component={RouterLink} href={paths.admin.products.edit(product.id)} variant="subtitle2" color="inherit" noWrap sx={{ display: 'block' }}>
                      {product.name}
                    </Link>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {product.sku} · threshold {product.lowStockThreshold}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={product.stock <= 0 ? 'Out of stock' : `${product.stock} left`}
                    color={product.stock <= 0 ? 'error' : 'warning'}
                    variant="soft"
                    icon={<Iconify icon={product.stock <= 0 ? 'solar:close-circle-bold' : 'solar:danger-triangle-bold'} width={16} />}
                  />
                </Stack>
              ))}
              {!isLoading && !data?.lowStockProducts?.length && (
                <Typography variant="body2" sx={{ color: 'text.secondary', py: 2 }}>
                  All products are well stocked.
                </Typography>
              )}
            </Stack>
          </SectionCard>
        </Box>

        <Box sx={{ gridColumn: { lg: 'span 6' } }}>
          <SectionCard title="Recent Customer Messages" action={<Chip size="small" label={`${messages.filter((m) => !m.read).length} unread`} />}>
            <Stack divider={<Divider />} sx={{ px: { xs: 2, md: 3 }, pb: 2 }}>
              {messages.slice(0, 5).map((message) => (
                <Stack key={message.id} direction="row" spacing={2} sx={{ py: 1.25 }}>
                  <Avatar sx={{ bgcolor: message.read ? 'background.neutral' : 'primary.lighter', color: 'primary.dark', fontSize: 14, fontWeight: 700 }}>
                    {initials(message.name)}
                  </Avatar>
                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography variant="subtitle2" noWrap>
                        {message.name}
                      </Typography>
                      <Chip size="small" label={message.channel} variant="outlined" sx={{ height: 20, fontSize: 11 }} />
                      {!message.read && <Box aria-label="Unread" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main', flexShrink: 0 }} />}
                    </Stack>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {message.message}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {fShopDateTime(message.date)}
                    </Typography>
                  </Box>
                  {!message.read && (
                    <Button size="small" color="inherit" onClick={() => markRead(message.id)} sx={{ alignSelf: 'center', flexShrink: 0 }}>
                      Mark read
                    </Button>
                  )}
                </Stack>
              ))}
            </Stack>
          </SectionCard>
        </Box>
      </Box>
    </>
  );
}
