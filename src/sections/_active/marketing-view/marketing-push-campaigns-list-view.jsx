import dayjs from 'dayjs';
import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { toast } from 'src/components/snackbar';

import { MarketingPageHeader } from './components/marketing-page-header';
import { MarketingPushFormDialog } from './components/marketing-push-form-dialog';
import { MarketingPushTableRow } from './components/marketing-push-table-row';
import { MarketingStatsCards } from './components/marketing-stats-cards';
import { MarketingTableShell } from './components/marketing-table-shell';
import { useMarketingTable } from './hooks/use-marketing-table';
import { PUSH_FILTER_FIELDS, PUSH_TABLE_HEAD } from './marketing-config';
import { MARKETING_PUSH_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesPushFilters(campaign, filterState) {
  if (filterState.status !== 'all' && campaign.status !== filterState.status) return false;

  if (filterState.segment !== 'all' && campaign.segment !== filterState.segment) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${campaign.name} ${campaign.title} ${campaign.message} ${campaign.segment}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  // Match on whichever timestamp the campaign actually has: a sent
  // campaign filters on its send time, a pending one on its schedule.
  const { startDate, endDate } = filterState.dateRange || {};
  const timestamp = campaign.sentAt || campaign.scheduledAt;

  if (startDate || endDate) {
    if (!timestamp) return false;
    if (startDate && dayjs(timestamp).isBefore(dayjs(startDate).startOf('day'))) return false;
    if (endDate && dayjs(timestamp).isAfter(dayjs(endDate).endOf('day'))) return false;
  }

  return true;
}

const SAVE_TOAST_BY_STATUS = {
  Sent: 'Campaign sent',
  Scheduled: 'Campaign scheduled',
  Draft: 'Draft saved',
};

// ----------------------------------------------------------------------
// Push notification campaigns with audience segments. A campaign is
// composed against a segment, sent immediately or scheduled, and reports
// delivery and open numbers once it has gone out.
// ----------------------------------------------------------------------

export function MarketingPushCampaignsListView() {
  const [campaigns, setCampaigns] = useState(MARKETING_PUSH_DUMMY_DATA);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [campaignToDelete, setCampaignToDelete] = useState(null);

  const formDialog = useBoolean();
  const confirmDelete = useBoolean();

  const tableState = useMarketingTable({
    rows: campaigns,
    filterFields: PUSH_FILTER_FIELDS,
    matcher: matchesPushFilters,
    defaultOrderBy: 'scheduledAt',
  });

  const statsItems = useMemo(() => {
    const sent = campaigns.filter((campaign) => campaign.status === 'Sent');
    const delivered = sent.reduce((sum, campaign) => sum + campaign.delivered, 0);
    const opened = sent.reduce((sum, campaign) => sum + campaign.opened, 0);
    const openRate = delivered ? Math.round((opened / delivered) * 100) : 0;

    return [
      { title: 'Total campaigns', total: campaigns.length, helperText: 'All push campaigns', icon: 'folder', color: 'primary' },
      {
        title: 'Scheduled',
        total: campaigns.filter((campaign) => campaign.status === 'Scheduled').length,
        helperText: 'Queued to send',
        icon: 'user',
        color: 'info',
      },
      { title: 'Notifications delivered', total: delivered, helperText: `${sent.length} campaigns sent`, icon: 'dashboard', color: 'success' },
      { title: 'Average open rate (%)', total: openRate, helperText: '% of delivered pushes opened', icon: 'analytics', color: 'warning' },
    ];
  }, [campaigns]);

  const handleOpenAdd = useCallback(() => {
    setEditingCampaign(null);
    formDialog.onTrue();
  }, [formDialog]);

  const handleOpenEdit = useCallback(
    (row) => {
      setEditingCampaign(row);
      formDialog.onTrue();
    },
    [formDialog]
  );

  // `sendNow` distinguishes the dialog's "Save as draft" button from its
  // send/schedule button; an immediate send is stamped as already sent.
  const handleSaveCampaign = useCallback(
    (payload, sendNow) => {
      const isImmediate = payload.scheduleType === 'Immediate';

      let status = 'Draft';
      if (sendNow) status = isImmediate ? 'Sent' : 'Scheduled';

      const sentAt = sendNow && isImmediate ? new Date().toISOString() : null;

      if (editingCampaign) {
        setCampaigns((prev) => prev.map((campaign) => (campaign.id === editingCampaign.id ? { ...campaign, ...payload, status, sentAt } : campaign)));
        toast.success(status === 'Sent' ? 'Campaign sent' : 'Campaign updated');
        return { ok: true };
      }

      setCampaigns((prev) => [
        {
          ...payload,
          id: `PSH-${Date.now().toString().slice(-4)}`,
          status,
          sentAt,
          delivered: 0,
          opened: 0,
          createdBy: 'Sarah Whitfield',
        },
        ...prev,
      ]);

      toast.success(SAVE_TOAST_BY_STATUS[status]);
      return { ok: true };
    },
    [editingCampaign]
  );

  const handleSendCampaign = useCallback((row) => {
    setCampaigns((prev) => prev.map((campaign) => (campaign.id === row.id ? { ...campaign, status: 'Sent', sentAt: new Date().toISOString(), scheduledAt: null } : campaign)));
    toast.success(`"${row.name}" is on its way to ${row.segment}`);
  }, []);

  const handleCancelCampaign = useCallback((row) => {
    setCampaigns((prev) => prev.map((campaign) => (campaign.id === row.id ? { ...campaign, status: 'Cancelled' } : campaign)));
    toast.success('Campaign cancelled');
  }, []);

  const handleRequestDelete = useCallback(
    (row) => {
      setCampaignToDelete(row);
      confirmDelete.onTrue();
    },
    [confirmDelete]
  );

  const handleConfirmDelete = useCallback(() => {
    setCampaigns((prev) => prev.filter((campaign) => campaign.id !== campaignToDelete.id));
    toast.success('Campaign deleted');
    confirmDelete.onFalse();
    setCampaignToDelete(null);
  }, [campaignToDelete, confirmDelete]);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <CustomBreadcrumbs
          heading="Push Campaigns"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Marketing' }, { name: 'Push Campaigns' }]}
          sx={{ mb: 0 }}
        />

        <MarketingPageHeader
          title="Push notification campaigns"
          description="Compose a push, target an audience segment, and send it straight away or schedule it. Delivery and open numbers land here once it has gone out."
          actionLabel="New campaign"
          onAction={handleOpenAdd}
        />

        <MarketingStatsCards items={statsItems} />

        <MarketingTableShell
          tableState={tableState}
          headLabel={PUSH_TABLE_HEAD}
          minWidth={1500}
          renderRow={(row, serialNumber) => (
            <MarketingPushTableRow
              key={row.id}
              row={row}
              serialNumber={serialNumber}
              onEditRow={() => handleOpenEdit(row)}
              onSendRow={() => handleSendCampaign(row)}
              onCancelRow={() => handleCancelCampaign(row)}
              onDeleteRow={() => handleRequestDelete(row)}
            />
          )}
        />
      </Box>

      <MarketingPushFormDialog
        open={formDialog.value}
        mode={editingCampaign ? 'edit' : 'add'}
        initialValues={editingCampaign}
        onClose={formDialog.onFalse}
        onSave={handleSaveCampaign}
        onExited={() => setEditingCampaign(null)}
      />

      <ConfirmDialog
        open={confirmDelete.value}
        onClose={confirmDelete.onFalse}
        title="Delete push campaign"
        content={
          <>
            Are you sure you want to delete <strong>{campaignToDelete?.name}</strong>? Its delivery history will be removed with it.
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
