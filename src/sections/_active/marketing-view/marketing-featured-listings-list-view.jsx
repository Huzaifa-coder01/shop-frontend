import dayjs from 'dayjs';
import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { toast } from 'src/components/snackbar';

import { MarketingFeaturedFormDialog } from './components/marketing-featured-form-dialog';
import { MarketingFeaturedTableRow } from './components/marketing-featured-table-row';
import { MarketingPageHeader } from './components/marketing-page-header';
import { MarketingStatsCards } from './components/marketing-stats-cards';
import { MarketingTableShell } from './components/marketing-table-shell';
import { useMarketingTable } from './hooks/use-marketing-table';
import { FEATURED_FILTER_FIELDS, FEATURED_TABLE_HEAD } from './marketing-config';
import { MARKETING_FEATURED_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesFeaturedFilters(slot, filterState) {
  if (filterState.status !== 'all' && slot.status !== filterState.status) return false;

  if (filterState.surface !== 'all' && slot.surface !== filterState.surface) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${slot.slotName} ${slot.surface} ${slot.listingName} ${slot.ownerName} ${slot.listingId}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  const { startDate, endDate } = filterState.dateRange || {};
  if (startDate || endDate) {
    if (!slot.startDate) return false;
    if (startDate && dayjs(slot.endDate).isBefore(dayjs(startDate).startOf('day'))) return false;
    if (endDate && dayjs(slot.startDate).isAfter(dayjs(endDate).endOf('day'))) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// An unassigned slot is Available; an assigned one is Reserved until its
// run starts, Occupied while it runs, and Expired once it ends.
// ----------------------------------------------------------------------

function deriveSlotStatus(slot) {
  if (!slot.listingName) return 'Available';
  if (dayjs().isAfter(dayjs(slot.endDate))) return 'Expired';
  if (dayjs().isBefore(dayjs(slot.startDate))) return 'Reserved';
  return 'Occupied';
}

// ----------------------------------------------------------------------
// Featured listing slots and placement control. Each row is a paid slot on
// one app surface; admins assign a listing to it, set what it costs and
// when it runs, and reorder the running order with the position arrows.
// ----------------------------------------------------------------------

export function MarketingFeaturedListingsListView() {
  const [slots, setSlots] = useState(MARKETING_FEATURED_DUMMY_DATA);
  const [editingSlot, setEditingSlot] = useState(null);
  const [slotToDelete, setSlotToDelete] = useState(null);

  const formDialog = useBoolean();
  const confirmDelete = useBoolean();

  const tableState = useMarketingTable({
    rows: slots,
    filterFields: FEATURED_FILTER_FIELDS,
    matcher: matchesFeaturedFilters,
    defaultOrderBy: 'position',
  });

  const statsItems = useMemo(() => {
    const occupied = slots.filter((slot) => slot.status === 'Occupied');
    const revenue = slots.filter((slot) => slot.listingName).reduce((sum, slot) => sum + slot.slotPrice, 0);
    const fillRate = slots.length ? Math.round((occupied.length / slots.length) * 100) : 0;

    return [
      { title: 'Total slots', total: slots.length, helperText: 'Across all surfaces', icon: 'folder', color: 'primary' },
      { title: 'Occupied', total: occupied.length, helperText: 'Running right now', icon: 'dashboard', color: 'success' },
      {
        title: 'Available',
        total: slots.filter((slot) => slot.status === 'Available').length,
        helperText: 'Open for sale',
        icon: 'user',
        color: 'warning',
      },
      { title: 'Booked slot revenue', total: revenue, currency: '$', helperText: `${fillRate}% fill rate`, icon: 'analytics', color: 'info' },
    ];
  }, [slots]);

  // Slots on the same surface compete for the same running order, so
  // reordering and position clashes are always scoped to one surface.
  const surfaceOrder = useMemo(() => {
    const bySurface = {};

    slots.forEach((slot) => {
      bySurface[slot.surface] = bySurface[slot.surface] || [];
      bySurface[slot.surface].push(slot);
    });

    Object.values(bySurface).forEach((group) => group.sort((a, b) => a.position - b.position));

    return bySurface;
  }, [slots]);

  const handleOpenAdd = useCallback(() => {
    setEditingSlot(null);
    formDialog.onTrue();
  }, [formDialog]);

  const handleOpenEdit = useCallback(
    (row) => {
      setEditingSlot(row);
      formDialog.onTrue();
    },
    [formDialog]
  );

  const handleSaveSlot = useCallback(
    (payload) => {
      const positionTaken = slots.some((slot) => slot.surface === payload.surface && slot.position === payload.position && slot.id !== editingSlot?.id);

      if (positionTaken) {
        return { ok: false, error: `Position ${payload.position} on ${payload.surface} is already taken.` };
      }

      const listingTaken = slots.some((slot) => payload.listingId && slot.listingId === payload.listingId && slot.id !== editingSlot?.id && slot.status !== 'Expired');

      if (listingTaken) {
        return { ok: false, error: `${payload.listingId} already holds another active featured slot.` };
      }

      if (editingSlot) {
        setSlots((prev) =>
          prev.map((slot) => {
            if (slot.id !== editingSlot.id) return slot;

            const merged = { ...slot, ...payload };
            return { ...merged, status: deriveSlotStatus(merged) };
          })
        );
        toast.success('Slot updated');
        return { ok: true };
      }

      const nextSlot = { ...payload, id: `FTR-${Date.now().toString().slice(-4)}`, impressions: 0, clicks: 0 };

      setSlots((prev) => [{ ...nextSlot, status: deriveSlotStatus(nextSlot) }, ...prev]);
      toast.success('Slot created');
      return { ok: true };
    },
    [editingSlot, slots]
  );

  // Swaps this slot's position with its neighbour on the same surface.
  const handleMove = useCallback(
    (row, direction) => {
      const group = surfaceOrder[row.surface] || [];
      const index = group.findIndex((slot) => slot.id === row.id);
      const neighbour = group[index + direction];

      if (!neighbour) return;

      setSlots((prev) =>
        prev.map((slot) => {
          if (slot.id === row.id) return { ...slot, position: neighbour.position };
          if (slot.id === neighbour.id) return { ...slot, position: row.position };
          return slot;
        })
      );

      toast.success(`${row.slotName} moved ${direction === -1 ? 'up' : 'down'}`);
    },
    [surfaceOrder]
  );

  const handleClearSlot = useCallback((row) => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === row.id ? { ...slot, listingName: '', listingId: '', ownerName: '', startDate: null, endDate: null, status: 'Available', impressions: 0, clicks: 0 } : slot
      )
    );
    toast.success(`${row.slotName} is now available`);
  }, []);

  const handleRequestDelete = useCallback(
    (row) => {
      setSlotToDelete(row);
      confirmDelete.onTrue();
    },
    [confirmDelete]
  );

  const handleConfirmDelete = useCallback(() => {
    setSlots((prev) => prev.filter((slot) => slot.id !== slotToDelete.id));
    toast.success('Slot deleted');
    confirmDelete.onFalse();
    setSlotToDelete(null);
  }, [confirmDelete, slotToDelete]);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <CustomBreadcrumbs
          heading="Featured Listings"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Marketing' }, { name: 'Featured Listings' }]}
          sx={{ mb: 0 }}
        />

        <MarketingPageHeader
          title="Featured listing slots"
          description="Sell and fill the promoted placements across the app. Assign a listing to a slot, set what it costs and when it runs, and use the arrows to control the running order on each surface."
          actionLabel="Create slot"
          onAction={handleOpenAdd}
        />

        <MarketingStatsCards items={statsItems} />

        <MarketingTableShell
          tableState={tableState}
          headLabel={FEATURED_TABLE_HEAD}
          minWidth={1550}
          renderRow={(row, serialNumber) => {
            const group = surfaceOrder[row.surface] || [];
            const index = group.findIndex((slot) => slot.id === row.id);

            return (
              <MarketingFeaturedTableRow
                key={row.id}
                row={row}
                serialNumber={serialNumber}
                isFirstInSurface={index <= 0}
                isLastInSurface={index === group.length - 1}
                onEditRow={() => handleOpenEdit(row)}
                onMoveUp={() => handleMove(row, -1)}
                onMoveDown={() => handleMove(row, 1)}
                onClearRow={() => handleClearSlot(row)}
                onDeleteRow={() => handleRequestDelete(row)}
              />
            );
          }}
        />
      </Box>

      <MarketingFeaturedFormDialog
        open={formDialog.value}
        mode={editingSlot ? 'edit' : 'add'}
        initialValues={editingSlot}
        onClose={formDialog.onFalse}
        onSave={handleSaveSlot}
        onExited={() => setEditingSlot(null)}
      />

      <ConfirmDialog
        open={confirmDelete.value}
        onClose={confirmDelete.onFalse}
        title="Delete featured slot"
        content={
          <>
            Are you sure you want to delete <strong>{slotToDelete?.slotName}</strong>? The placement will disappear from the app.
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
