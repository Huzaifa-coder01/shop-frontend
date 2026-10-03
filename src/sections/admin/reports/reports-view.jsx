import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { fPKR } from 'src/utils/currency';
import { fCount } from 'src/utils/formatters';
import { exportToCsv } from 'src/utils/export-csv';

import { Iconify } from 'src/components/iconify';
import { StatusChip, ErrorState, ProductMedia } from 'src/components/shop/common';
import { BarList, KpiGrid, ChartCard, DataTable, SeriesTable, adminCardSx, TrendAreaChart, AdminPageHeader, CountColumnChart } from 'src/components/shop/admin';

import { useGetReportQuery } from 'src/store/Reducer/shop-api';

const RANGES = [
  { value: 7, label: 'Last 7 days' },
  { value: 30, label: 'Last 30 days' },
  { value: 90, label: 'Last 90 days' },
  { value: 180, label: 'Last 6 months' },
  { value: 0, label: 'All time' },
];

const TABS = [
  { value: 'sales', label: 'Sales', icon: 'solar:wallet-money-bold-duotone' },
  { value: 'orders', label: 'Orders', icon: 'solar:cart-large-2-bold-duotone' },
  { value: 'products', label: 'Products', icon: 'solar:bag-4-bold-duotone' },
  { value: 'customers', label: 'Customers', icon: 'solar:users-group-rounded-bold-duotone' },
];

const grid = (columns) => ({ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: columns } });

const countTable = (rows, labelHeader) => <SeriesTable rows={rows} labelHeader={labelHeader} valueHeader="Orders" />;

export function ReportsView() {
  const router = useRouter();
  const [days, setDays] = useState(30);
  const [tab, setTab] = useState('sales');
  const { data, isLoading, isFetching, isError, error, refetch } = useGetReportQuery({ days });

  if (isError) return <ErrorState title="Failed to load report" description={error?.message} onRetry={refetch} />;

  const s = data?.summary ?? {};
  const inv = data?.inventory ?? {};
  const series = data?.series ?? [];
  const rangeLabel = RANGES.find((r) => r.value === days)?.label.toLowerCase();

  const exportReport = () =>
    exportToCsv(
      `report-${tab}-${days || 'all'}d`,
      [
        { label: 'Period', value: (r) => r.label },
        { label: 'Revenue (PKR)', value: (r) => r.revenue },
        { label: 'Orders', value: (r) => r.orders },
      ],
      series
    );

  const sales = (
    <Box sx={grid('2fr 1fr')}>
      <ChartCard
        title="Revenue"
        subtitle={`Excludes cancelled orders · ${rangeLabel}`}
        table={<SeriesTable rows={series.map((p) => ({ label: p.label, value: p.revenue }))} valueHeader="Revenue" format={fPKR} />}
      >
        {data && <TrendAreaChart data={series.map((p) => ({ label: p.label, value: p.revenue }))} />}
      </ChartCard>
      <ChartCard title="Payment methods" subtitle="Share of orders" table={countTable(data?.paymentBreakdown ?? [], 'Method')}>
        <BarList items={data?.paymentBreakdown ?? []} format={(v) => `${fCount(v)} orders`} />
        <Box sx={{ mt: 3, p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Discounts given
          </Typography>
          <Typography variant="h6">{fPKR(s.discounts)}</Typography>
        </Box>
      </ChartCard>
      <Box sx={{ gridColumn: { lg: 'span 2' } }}>
        <ChartCard
          title="Orders over time"
          subtitle="Completed and in-progress orders"
          table={<SeriesTable rows={series.map((p) => ({ label: p.label, value: p.orders }))} valueHeader="Orders" />}
        >
          {data && <CountColumnChart data={series.map((p) => ({ label: p.label, value: p.orders }))} />}
        </ChartCard>
      </Box>
    </Box>
  );

  const orders = (
    <Box sx={grid('1fr 1fr')}>
      <ChartCard title="Orders by status" table={countTable(data?.statusBreakdown ?? [], 'Status')}>
        <BarList
          items={(data?.statusBreakdown ?? []).map((r) => ({ ...r, adornment: <StatusChip status={r.label} />, replaceLabel: true }))}
          format={(v) => `${fCount(v)} orders`}
        />
      </ChartCard>
      <ChartCard title="Top cities" subtitle="By number of orders" table={countTable(data?.cityBreakdown ?? [], 'City')}>
        <BarList items={data?.cityBreakdown ?? []} format={(v) => `${fCount(v)} orders`} />
      </ChartCard>
      <Box sx={{ gridColumn: { lg: 'span 2' } }}>
        <ChartCard title="Order volume" table={<SeriesTable rows={series.map((p) => ({ label: p.label, value: p.orders }))} valueHeader="Orders" />}>
          {data && <CountColumnChart data={series.map((p) => ({ label: p.label, value: p.orders }))} />}
        </ChartCard>
      </Box>
    </Box>
  );

  const products = (
    <Stack spacing={3}>
      <KpiGrid
        columns={4}
        loading={isLoading}
        items={[
          { title: 'Active products', total: inv.active, percent: inv.activeChange, icon: 'solar:check-circle-bold-duotone', color: 'success' },
          { title: 'Drafts', total: inv.draft, percent: inv.draftChange, icon: 'solar:pen-bold-duotone', color: 'secondary' },
          {
            title: 'Low / out of stock',
            display: `${inv.lowStock ?? 0} / ${inv.outOfStock ?? 0}`,
            percent: inv.lowStockChange,
            icon: 'solar:box-bold-duotone',
            color: 'warning',
            href: `${paths.admin.products.root}?status=Low Stock`,
            moduleLabel: 'Low stock products',
          },
          { title: 'Stock value', display: fPKR(inv.stockValue), percent: inv.stockValueChange, icon: 'solar:wallet-money-bold-duotone', color: 'primary' },
        ]}
      />
      <Box sx={grid('2fr 1fr')}>
        <DataTable
          ariaLabel="Top products"
          rows={data?.topProducts ?? []}
          loading={isLoading}
          defaultOrderBy="revenue"
          defaultOrder="desc"
          onRowClick={(p) => router.push(paths.admin.products.edit(p.id))}
          emptyTitle="No sales in this period"
          toolbar={
            <Typography variant="h6" component="h2" sx={{ px: 3, pt: 2.5, pb: 1 }}>
              Top products
            </Typography>
          }
          columns={[
            {
              id: 'name',
              label: 'Product',
              render: (p) => (
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <ProductMedia product={p} ratio="1 / 1" sx={{ width: 36, borderRadius: 1, flexShrink: 0 }} />
                  <Box>
                    <Typography variant="subtitle2">{p.name}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {p.sku}
                    </Typography>
                  </Box>
                </Stack>
              ),
            },
            { id: 'units', label: 'Units sold', align: 'center' },
            { id: 'revenue', label: 'Revenue', align: 'right', render: (p) => fPKR(p.revenue) },
          ]}
        />
        <Stack spacing={3}>
          <ChartCard
            title="Top collections"
            table={
              <SeriesTable rows={(data?.topCollections ?? []).map((c) => ({ label: c.name, value: c.revenue }))} labelHeader="Collection" valueHeader="Revenue" format={fPKR} />
            }
          >
            <BarList items={(data?.topCollections ?? []).map((c) => ({ label: c.name, value: c.revenue }))} />
          </ChartCard>
          <ChartCard
            title="Top fabrics"
            table={<SeriesTable rows={(data?.topFabrics ?? []).map((c) => ({ label: c.name, value: c.revenue }))} labelHeader="Fabric" valueHeader="Revenue" format={fPKR} />}
          >
            <BarList items={(data?.topFabrics ?? []).map((c) => ({ label: c.name, value: c.revenue }))} />
          </ChartCard>
        </Stack>
      </Box>
    </Stack>
  );

  const customers = (
    <Box sx={grid('2fr 1fr')}>
      <DataTable
        ariaLabel="Top customers"
        rows={data?.topCustomers ?? []}
        loading={isLoading}
        defaultOrderBy="revenue"
        defaultOrder="desc"
        onRowClick={(c) => router.push(paths.admin.customers.details(c.id))}
        emptyTitle="No customer orders in this period"
        toolbar={
          <Typography variant="h6" component="h2" sx={{ px: 3, pt: 2.5, pb: 1 }}>
            Top customers
          </Typography>
        }
        columns={[
          { id: 'name', label: 'Customer', render: (c) => <Typography variant="subtitle2">{c.name}</Typography> },
          { id: 'city', label: 'City' },
          { id: 'orders', label: 'Orders', align: 'center' },
          { id: 'revenue', label: 'Spent', align: 'right', render: (c) => fPKR(c.revenue) },
        ]}
      />
      <Stack spacing={3}>
        <KpiGrid
          columns={1}
          loading={isLoading}
          items={[{ title: `New customers · ${rangeLabel}`, total: s.newCustomers, percent: s.newCustomersChange, icon: 'solar:user-plus-bold-duotone', color: 'info' }]}
        />
        <ChartCard title="Customers by city" table={countTable(data?.cityBreakdown ?? [], 'City')}>
          <BarList items={data?.cityBreakdown ?? []} format={(v) => `${fCount(v)} orders`} />
        </ChartCard>
      </Stack>
    </Box>
  );

  return (
    <>
      <AdminPageHeader
        title="Reports"
        subtitle="Sales performance and trends"
        links={[{ name: 'Reports' }]}
        actions={
          <>
            <TextField select size="small" label="Period" value={days} onChange={(e) => setDays(Number(e.target.value))} sx={{ minWidth: 160 }}>
              {RANGES.map((r) => (
                <MenuItem key={r.value} value={r.value}>
                  {r.label}
                </MenuItem>
              ))}
            </TextField>
            <Button variant="outlined" color="inherit" onClick={exportReport} disabled={!series.length} startIcon={<Iconify icon="solar:export-bold" />}>
              Export
            </Button>
          </>
        }
      />

      <KpiGrid
        columns={4}
        loading={isLoading}
        sx={{ mb: 3, opacity: isFetching && !isLoading ? 0.6 : 1, transition: 'opacity 0.2s' }}
        items={[
          { title: 'Revenue', display: fPKR(s.revenue), percent: s.revenueChange, icon: 'solar:wallet-money-bold-duotone', color: 'primary' },
          { title: 'Orders', total: s.orders, percent: s.ordersChange, icon: 'solar:cart-large-2-bold-duotone', color: 'info' },
          { title: 'Average order value', display: fPKR(s.averageOrderValue), percent: s.averageOrderValueChange, icon: 'solar:tag-price-bold-duotone', color: 'secondary' },
          { title: 'Units sold', total: s.unitsSold, percent: s.unitsSoldChange, icon: 'solar:bag-4-bold-duotone', color: 'success' },
        ]}
      />

      <Card sx={{ ...adminCardSx, mb: 3 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" allowScrollButtonsMobile sx={{ px: 2 }} aria-label="Report type">
          {TABS.map((t) => (
            <Tab key={t.value} value={t.value} label={t.label} icon={<Iconify icon={t.icon} />} iconPosition="start" />
          ))}
        </Tabs>
      </Card>

      {tab === 'sales' && sales}
      {tab === 'orders' && orders}
      {tab === 'products' && products}
      {tab === 'customers' && customers}
    </>
  );
}
