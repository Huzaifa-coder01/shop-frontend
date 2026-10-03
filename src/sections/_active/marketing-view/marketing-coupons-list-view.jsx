import dayjs from 'dayjs';
import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { toast } from 'src/components/snackbar';

import { MarketingCouponFormDialog } from './components/marketing-coupon-form-dialog';
import { MarketingCouponTableRow } from './components/marketing-coupon-table-row';
import { MarketingPageHeader } from './components/marketing-page-header';
import { MarketingStatsCards } from './components/marketing-stats-cards';
import { MarketingTableShell } from './components/marketing-table-shell';
import { useMarketingTable } from './hooks/use-marketing-table';
import { COUPON_FILTER_FIELDS, COUPON_TABLE_HEAD } from './marketing-config';
import { MARKETING_COUPON_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesCouponFilters(coupon, filterState) {
  if (filterState.status !== 'all' && coupon.status !== filterState.status) return false;

  if (filterState.appliesTo !== 'all' && coupon.appliesTo !== filterState.appliesTo) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${coupon.code} ${coupon.description} ${coupon.appliesTo}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate && dayjs(coupon.expiryDate).isBefore(dayjs(startDate).startOf('day'))) return false;
  if (endDate && dayjs(coupon.expiryDate).isAfter(dayjs(endDate).endOf('day'))) return false;

  return true;
}

// ----------------------------------------------------------------------
// Derives the status a code should carry from its own limits and dates, so
// a coupon that runs out of redemptions or passes its expiry reports that
// without an admin having to set it by hand. A code an admin has switched
// off stays Disabled regardless.
// ----------------------------------------------------------------------

function deriveCouponStatus(coupon) {
  if (coupon.status === 'Disabled') return 'Disabled';
  if (dayjs().isAfter(dayjs(coupon.expiryDate))) return 'Expired';
  if (coupon.usedCount >= coupon.usageLimitTotal) return 'Exhausted';
  if (dayjs().isBefore(dayjs(coupon.startDate))) return 'Scheduled';
  return 'Active';
}

// ----------------------------------------------------------------------
// Coupon & discount codes with usage limits and expiry.
// ----------------------------------------------------------------------

export function MarketingCouponsListView() {
  const [coupons, setCoupons] = useState(MARKETING_COUPON_DUMMY_DATA);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [couponToDelete, setCouponToDelete] = useState(null);

  const formDialog = useBoolean();
  const confirmDelete = useBoolean();

  const tableState = useMarketingTable({
    rows: coupons,
    filterFields: COUPON_FILTER_FIELDS,
    matcher: matchesCouponFilters,
    defaultOrderBy: 'expiryDate',
  });

  const statsItems = useMemo(() => {
    const redeemed = coupons.reduce((sum, coupon) => sum + coupon.usedCount, 0);
    const expiringSoon = coupons.filter((coupon) => coupon.status === 'Active' && dayjs(coupon.expiryDate).diff(dayjs(), 'day') <= 30).length;

    return [
      { title: 'Total codes', total: coupons.length, helperText: 'All discount codes', icon: 'folder', color: 'primary' },
      {
        title: 'Active',
        total: coupons.filter((coupon) => coupon.status === 'Active').length,
        helperText: 'Redeemable right now',
        icon: 'dashboard',
        color: 'success',
      },
      { title: 'Total redemptions', total: redeemed, helperText: 'Across all codes', icon: 'analytics', color: 'info' },
      { title: 'Expiring in 30 days', total: expiringSoon, helperText: 'Active codes ending soon', icon: 'user', color: 'warning' },
    ];
  }, [coupons]);

  const handleOpenAdd = useCallback(() => {
    setEditingCoupon(null);
    formDialog.onTrue();
  }, [formDialog]);

  const handleOpenEdit = useCallback(
    (row) => {
      setEditingCoupon(row);
      formDialog.onTrue();
    },
    [formDialog]
  );

  const handleSaveCoupon = useCallback(
    (payload) => {
      const duplicateCode = coupons.some((coupon) => coupon.code === payload.code && coupon.id !== editingCoupon?.id);

      if (duplicateCode) {
        return { ok: false, error: `The code ${payload.code} is already in use.` };
      }

      if (editingCoupon) {
        setCoupons((prev) =>
          prev.map((coupon) => {
            if (coupon.id !== editingCoupon.id) return coupon;

            const merged = { ...coupon, ...payload };
            return { ...merged, status: deriveCouponStatus(merged) };
          })
        );
        toast.success('Coupon updated');
        return { ok: true };
      }

      const nextCoupon = { ...payload, id: `CPN-${Date.now().toString().slice(-4)}`, usedCount: 0, createdBy: 'Sarah Whitfield' };

      setCoupons((prev) => [{ ...nextCoupon, status: deriveCouponStatus(nextCoupon) }, ...prev]);
      toast.success('Coupon created');
      return { ok: true };
    },
    [coupons, editingCoupon]
  );

  const handleToggleCoupon = useCallback((row) => {
    setCoupons((prev) =>
      prev.map((coupon) => {
        if (coupon.id !== row.id) return coupon;

        // Re-enabling hands the row back to the derived status so a code
        // that expired or ran out while disabled does not come back Active.
        const reEnabled = { ...coupon, status: 'Active' };
        return coupon.status === 'Disabled' ? { ...reEnabled, status: deriveCouponStatus(reEnabled) } : { ...coupon, status: 'Disabled' };
      })
    );

    toast.success(row.status === 'Disabled' ? 'Coupon re-enabled' : 'Coupon disabled');
  }, []);

  const handleRequestDelete = useCallback(
    (row) => {
      setCouponToDelete(row);
      confirmDelete.onTrue();
    },
    [confirmDelete]
  );

  const handleConfirmDelete = useCallback(() => {
    setCoupons((prev) => prev.filter((coupon) => coupon.id !== couponToDelete.id));
    toast.success('Coupon deleted');
    confirmDelete.onFalse();
    setCouponToDelete(null);
  }, [confirmDelete, couponToDelete]);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <CustomBreadcrumbs
          heading="Coupons & Discounts"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Marketing' }, { name: 'Coupons & Discounts' }]}
          sx={{ mb: 0 }}
        />

        <MarketingPageHeader
          title="Coupons & discount codes"
          description="Issue discount codes with redemption caps, per-user limits and an expiry date. Codes retire themselves once a limit or the expiry is reached."
          actionLabel="Create coupon"
          onAction={handleOpenAdd}
        />

        <MarketingStatsCards items={statsItems} />

        <MarketingTableShell
          tableState={tableState}
          headLabel={COUPON_TABLE_HEAD}
          minWidth={1400}
          renderRow={(row, serialNumber) => (
            <MarketingCouponTableRow
              key={row.id}
              row={row}
              serialNumber={serialNumber}
              onEditRow={() => handleOpenEdit(row)}
              onToggleRow={() => handleToggleCoupon(row)}
              onDeleteRow={() => handleRequestDelete(row)}
            />
          )}
        />
      </Box>

      <MarketingCouponFormDialog
        open={formDialog.value}
        mode={editingCoupon ? 'edit' : 'add'}
        initialValues={editingCoupon}
        onClose={formDialog.onFalse}
        onSave={handleSaveCoupon}
        onExited={() => setEditingCoupon(null)}
      />

      <ConfirmDialog
        open={confirmDelete.value}
        onClose={confirmDelete.onFalse}
        title="Delete coupon"
        content={
          <>
            Are you sure you want to delete <strong>{couponToDelete?.code}</strong>? Customers holding this code will no longer be able to redeem it.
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
