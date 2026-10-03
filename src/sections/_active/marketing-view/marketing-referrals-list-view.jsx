import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { toast } from 'src/components/snackbar';

import { MarketingPageHeader } from './components/marketing-page-header';
import { MarketingReferralFormDialog } from './components/marketing-referral-form-dialog';
import { MarketingReferralTableRow } from './components/marketing-referral-table-row';
import { MarketingStatsCards } from './components/marketing-stats-cards';
import { MarketingTableShell } from './components/marketing-table-shell';
import { useMarketingTable } from './hooks/use-marketing-table';
import { REFERRAL_FILTER_FIELDS, REFERRAL_TABLE_HEAD } from './marketing-config';
import { MARKETING_REFERRAL_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesReferralFilters(programme, filterState) {
  if (filterState.status !== 'all' && programme.status !== filterState.status) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${programme.name} ${programme.description} ${programme.audience}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Referral programme configuration. One programme per audience, each
// setting what the referrer and the referee earn, which event pays the
// reward out, and how far a single user can take it.
// ----------------------------------------------------------------------

export function MarketingReferralsListView() {
  const [programmes, setProgrammes] = useState(MARKETING_REFERRAL_DUMMY_DATA);
  const [editingProgramme, setEditingProgramme] = useState(null);
  const [programmeToDelete, setProgrammeToDelete] = useState(null);

  const formDialog = useBoolean();
  const confirmDelete = useBoolean();

  const tableState = useMarketingTable({
    rows: programmes,
    filterFields: REFERRAL_FILTER_FIELDS,
    matcher: matchesReferralFilters,
    defaultOrderBy: 'updatedAt',
  });

  const statsItems = useMemo(() => {
    const totalReferrals = programmes.reduce((sum, programme) => sum + programme.totalReferrals, 0);
    const converted = programmes.reduce((sum, programme) => sum + programme.convertedReferrals, 0);
    const rewardsPaid = programmes.reduce((sum, programme) => sum + programme.rewardsPaid, 0);
    const conversionRate = totalReferrals ? Math.round((converted / totalReferrals) * 100) : 0;

    return [
      {
        title: 'Active programmes',
        total: programmes.filter((programme) => programme.status === 'Active').length,
        helperText: `${programmes.length} configured`,
        icon: 'folder',
        color: 'primary',
      },
      { title: 'Total referrals', total: totalReferrals, helperText: `${converted.toLocaleString()} converted`, icon: 'user', color: 'info' },
      { title: 'Conversion rate (%)', total: conversionRate, helperText: '% of referrals that qualified', icon: 'analytics', color: 'success' },
      { title: 'Rewards paid', total: rewardsPaid, currency: '$', helperText: 'Across all programmes', icon: 'dashboard', color: 'warning' },
    ];
  }, [programmes]);

  const handleOpenAdd = useCallback(() => {
    setEditingProgramme(null);
    formDialog.onTrue();
  }, [formDialog]);

  const handleOpenEdit = useCallback(
    (row) => {
      setEditingProgramme(row);
      formDialog.onTrue();
    },
    [formDialog]
  );

  const handleSaveProgramme = useCallback(
    (payload) => {
      // Two live programmes aimed at the same audience would both fire on
      // the same referral, so only one may be Active per audience.
      const audienceClash = programmes.some((programme) => programme.audience === payload.audience && programme.status === 'Active' && programme.id !== editingProgramme?.id);

      if (payload.status === 'Active' && audienceClash) {
        return { ok: false, error: `Another active programme already targets ${payload.audience}. Pause it first.` };
      }

      if (editingProgramme) {
        setProgrammes((prev) => prev.map((programme) => (programme.id === editingProgramme.id ? { ...programme, ...payload, updatedAt: new Date().toISOString() } : programme)));
        toast.success('Referral programme updated');
        return { ok: true };
      }

      setProgrammes((prev) => [
        {
          ...payload,
          id: `REF-${Date.now().toString().slice(-4)}`,
          totalReferrals: 0,
          convertedReferrals: 0,
          rewardsPaid: 0,
          updatedAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      toast.success('Referral programme created');
      return { ok: true };
    },
    [editingProgramme, programmes]
  );

  const handleToggleProgramme = useCallback(
    (row) => {
      if (row.status !== 'Active') {
        const audienceClash = programmes.some((programme) => programme.audience === row.audience && programme.status === 'Active' && programme.id !== row.id);

        if (audienceClash) {
          toast.error(`Another active programme already targets ${row.audience}.`);
          return;
        }
      }

      const nextStatus = row.status === 'Active' ? 'Paused' : 'Active';

      setProgrammes((prev) => prev.map((programme) => (programme.id === row.id ? { ...programme, status: nextStatus, updatedAt: new Date().toISOString() } : programme)));
      toast.success(nextStatus === 'Active' ? 'Programme is live' : 'Programme paused');
    },
    [programmes]
  );

  const handleRequestDelete = useCallback(
    (row) => {
      setProgrammeToDelete(row);
      confirmDelete.onTrue();
    },
    [confirmDelete]
  );

  const handleConfirmDelete = useCallback(() => {
    setProgrammes((prev) => prev.filter((programme) => programme.id !== programmeToDelete.id));
    toast.success('Referral programme deleted');
    confirmDelete.onFalse();
    setProgrammeToDelete(null);
  }, [confirmDelete, programmeToDelete]);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <CustomBreadcrumbs
          heading="Referral Programme"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Marketing' }, { name: 'Referral Programme' }]}
          sx={{ mb: 0 }}
        />

        <MarketingPageHeader
          title="Referral programme configuration"
          description="Set what each side of a referral earns, which event pays it out, and how many referrals one user can claim. Only one programme can be live per audience."
          actionLabel="Create programme"
          onAction={handleOpenAdd}
        />

        <MarketingStatsCards items={statsItems} />

        <MarketingTableShell
          tableState={tableState}
          headLabel={REFERRAL_TABLE_HEAD}
          minWidth={1500}
          renderRow={(row, serialNumber) => (
            <MarketingReferralTableRow
              key={row.id}
              row={row}
              serialNumber={serialNumber}
              onEditRow={() => handleOpenEdit(row)}
              onToggleRow={() => handleToggleProgramme(row)}
              onDeleteRow={() => handleRequestDelete(row)}
            />
          )}
        />
      </Box>

      <MarketingReferralFormDialog
        open={formDialog.value}
        mode={editingProgramme ? 'edit' : 'add'}
        initialValues={editingProgramme}
        onClose={formDialog.onFalse}
        onSave={handleSaveProgramme}
        onExited={() => setEditingProgramme(null)}
      />

      <ConfirmDialog
        open={confirmDelete.value}
        onClose={confirmDelete.onFalse}
        title="Delete referral programme"
        content={
          <>
            Are you sure you want to delete <strong>{programmeToDelete?.name}</strong>? Rewards already earned under it are not affected.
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
