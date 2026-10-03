import dayjs from 'dayjs';
import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { toast } from 'src/components/snackbar';

import { MarketingBannerFormDialog } from './components/marketing-banner-form-dialog';
import { MarketingBannerTableRow } from './components/marketing-banner-table-row';
import { MarketingPageHeader } from './components/marketing-page-header';
import { MarketingStatsCards } from './components/marketing-stats-cards';
import { MarketingTableShell } from './components/marketing-table-shell';
import { useMarketingTable } from './hooks/use-marketing-table';
import { BANNER_FILTER_FIELDS, BANNER_TABLE_HEAD } from './marketing-config';
import { MARKETING_BANNER_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesBannerFilters(banner, filterState) {
  if (filterState.status !== 'all' && banner.status !== filterState.status) return false;

  if (filterState.placement !== 'all' && banner.placement !== filterState.placement) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${banner.title} ${banner.subtitle} ${banner.placement} ${banner.audience}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  // A banner matches the range if its live window overlaps it at all,
  // rather than requiring the start date alone to fall inside.
  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(banner.endDate).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(banner.startDate).isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

// ----------------------------------------------------------------------
// Banner & promotion manager for the app home screens. Admins create a
// banner, point it at a placement and audience, schedule its live window,
// order it with a priority, and pause it without deleting it.
// ----------------------------------------------------------------------

export function MarketingBannersListView() {
  const [banners, setBanners] = useState(MARKETING_BANNER_DUMMY_DATA);
  const [editingBanner, setEditingBanner] = useState(null);
  const [bannerToDelete, setBannerToDelete] = useState(null);

  const formDialog = useBoolean();
  const confirmDelete = useBoolean();

  const tableState = useMarketingTable({
    rows: banners,
    filterFields: BANNER_FILTER_FIELDS,
    matcher: matchesBannerFilters,
    defaultOrderBy: 'priority',
  });

  const statsItems = useMemo(() => {
    const impressions = banners.reduce((sum, banner) => sum + banner.impressions, 0);
    const clicks = banners.reduce((sum, banner) => sum + banner.clicks, 0);

    return [
      { title: 'Total banners', total: banners.length, helperText: 'All placements', icon: 'folder', color: 'primary' },
      {
        title: 'Live now',
        total: banners.filter((banner) => banner.status === 'Active').length,
        helperText: 'Showing in app',
        icon: 'dashboard',
        color: 'success',
      },
      {
        title: 'Scheduled',
        total: banners.filter((banner) => banner.status === 'Scheduled').length,
        helperText: 'Queued to go live',
        icon: 'user',
        color: 'info',
      },
      { title: 'Total impressions', total: impressions, helperText: `${clicks.toLocaleString()} clicks`, icon: 'analytics', color: 'warning' },
    ];
  }, [banners]);

  const handleOpenAdd = useCallback(() => {
    setEditingBanner(null);
    formDialog.onTrue();
  }, [formDialog]);

  const handleOpenEdit = useCallback(
    (row) => {
      setEditingBanner(row);
      formDialog.onTrue();
    },
    [formDialog]
  );

  const handleSaveBanner = useCallback(
    (payload) => {
      const clashesWithPriority = banners.some((banner) => banner.placement === payload.placement && banner.priority === payload.priority && banner.id !== editingBanner?.id);

      if (clashesWithPriority) {
        return { ok: false, error: `Priority ${payload.priority} is already taken in ${payload.placement}.` };
      }

      if (editingBanner) {
        setBanners((prev) => prev.map((banner) => (banner.id === editingBanner.id ? { ...banner, ...payload } : banner)));
        toast.success('Banner updated');
        return { ok: true };
      }

      setBanners((prev) => [{ ...payload, id: `BNR-${Date.now().toString().slice(-4)}`, impressions: 0, clicks: 0 }, ...prev]);
      toast.success('Banner created');
      return { ok: true };
    },
    [banners, editingBanner]
  );

  const handleToggleBanner = useCallback((row) => {
    const nextStatus = row.status === 'Active' ? 'Paused' : 'Active';

    setBanners((prev) => prev.map((banner) => (banner.id === row.id ? { ...banner, status: nextStatus } : banner)));
    toast.success(nextStatus === 'Active' ? 'Banner is live' : 'Banner paused');
  }, []);

  const handleRequestDelete = useCallback(
    (row) => {
      setBannerToDelete(row);
      confirmDelete.onTrue();
    },
    [confirmDelete]
  );

  const handleConfirmDelete = useCallback(() => {
    setBanners((prev) => prev.filter((banner) => banner.id !== bannerToDelete.id));
    toast.success('Banner deleted');
    confirmDelete.onFalse();
    setBannerToDelete(null);
  }, [bannerToDelete, confirmDelete]);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <CustomBreadcrumbs
          heading="Banners & Promotions"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Marketing' }, { name: 'Banners & Promotions' }]}
          sx={{ mb: 0 }}
        />

        <MarketingPageHeader
          title="Banners & promotions"
          description="Publish promotional banners to the app home screens, control their order, and schedule when each one runs."
          actionLabel="Create banner"
          onAction={handleOpenAdd}
        />

        <MarketingStatsCards items={statsItems} />

        <MarketingTableShell
          tableState={tableState}
          headLabel={BANNER_TABLE_HEAD}
          minWidth={1400}
          renderRow={(row, serialNumber) => (
            <MarketingBannerTableRow
              key={row.id}
              row={row}
              serialNumber={serialNumber}
              onEditRow={() => handleOpenEdit(row)}
              onToggleRow={() => handleToggleBanner(row)}
              onDeleteRow={() => handleRequestDelete(row)}
            />
          )}
        />
      </Box>

      <MarketingBannerFormDialog
        open={formDialog.value}
        mode={editingBanner ? 'edit' : 'add'}
        initialValues={editingBanner}
        onClose={formDialog.onFalse}
        onSave={handleSaveBanner}
        onExited={() => setEditingBanner(null)}
      />

      <ConfirmDialog
        open={confirmDelete.value}
        onClose={confirmDelete.onFalse}
        title="Delete banner"
        content={
          <>
            Are you sure you want to delete <strong>{bannerToDelete?.title}</strong>? It will stop showing in the app immediately.
          </>
        }
        action={
          <Button variant="contained" color="error" onClick={handleConfirmDelete}>
            Delete
          </Button>
        }
      />
    </>
  );
}
