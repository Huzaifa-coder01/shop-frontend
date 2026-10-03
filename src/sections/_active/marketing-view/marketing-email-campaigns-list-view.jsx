import dayjs from 'dayjs';
import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { toast } from 'src/components/snackbar';

import { MarketingEmailFormDialog } from './components/marketing-email-form-dialog';
import { MarketingEmailTableRow } from './components/marketing-email-table-row';
import { MarketingEmailTemplateEditor } from './components/marketing-email-template-editor';
import { MarketingEmailTemplateLibrary } from './components/marketing-email-template-library';
import { MarketingPageHeader } from './components/marketing-page-header';
import { MarketingStatsCards } from './components/marketing-stats-cards';
import { MarketingTableShell } from './components/marketing-table-shell';
import { useMarketingTable } from './hooks/use-marketing-table';
import { EMAIL_FILTER_FIELDS, EMAIL_TABLE_HEAD } from './marketing-config';
import { MARKETING_EMAIL_DUMMY_DATA, MARKETING_EMAIL_TEMPLATE_DUMMY_DATA } from './mocks/mock-data';

// ----------------------------------------------------------------------

function matchesEmailFilters(campaign, filterState) {
  if (filterState.status !== 'all' && campaign.status !== filterState.status) return false;

  if (filterState.segment !== 'all' && campaign.segment !== filterState.segment) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${campaign.name} ${campaign.subject} ${campaign.templateName} ${campaign.segment}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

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
// Email campaign builder and template editor. Campaigns sit on top; the
// template library they draw from sits underneath, so copy can be fixed
// and a campaign rebuilt without leaving the screen.
// ----------------------------------------------------------------------

export function MarketingEmailCampaignsListView() {
  const [campaigns, setCampaigns] = useState(MARKETING_EMAIL_DUMMY_DATA);
  const [templates, setTemplates] = useState(MARKETING_EMAIL_TEMPLATE_DUMMY_DATA);

  const [editingCampaign, setEditingCampaign] = useState(null);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [campaignToDelete, setCampaignToDelete] = useState(null);
  const [templateToDelete, setTemplateToDelete] = useState(null);

  const campaignDialog = useBoolean();
  const templateDialog = useBoolean();
  const confirmCampaignDelete = useBoolean();
  const confirmTemplateDelete = useBoolean();

  const tableState = useMarketingTable({
    rows: campaigns,
    filterFields: EMAIL_FILTER_FIELDS,
    matcher: matchesEmailFilters,
    defaultOrderBy: 'scheduledAt',
  });

  const statsItems = useMemo(() => {
    const sent = campaigns.filter((campaign) => campaign.status === 'Sent');
    const delivered = sent.reduce((sum, campaign) => sum + campaign.delivered, 0);
    const opened = sent.reduce((sum, campaign) => sum + campaign.opened, 0);
    const clicked = sent.reduce((sum, campaign) => sum + campaign.clicked, 0);
    const openRate = delivered ? Math.round((opened / delivered) * 100) : 0;
    const clickRate = delivered ? Math.round((clicked / delivered) * 100) : 0;

    return [
      { title: 'Total campaigns', total: campaigns.length, helperText: `${templates.length} templates`, icon: 'folder', color: 'primary' },
      { title: 'Emails delivered', total: delivered, helperText: `${sent.length} campaigns sent`, icon: 'dashboard', color: 'success' },
      { title: 'Average open rate (%)', total: openRate, helperText: '% of delivered emails opened', icon: 'analytics', color: 'info' },
      { title: 'Average click rate (%)', total: clickRate, helperText: '% of delivered emails clicked', icon: 'user', color: 'warning' },
    ];
  }, [campaigns, templates.length]);

  // ----- campaigns -------------------------------------------------------

  const handleOpenAddCampaign = useCallback(() => {
    setEditingCampaign(null);
    campaignDialog.onTrue();
  }, [campaignDialog]);

  const handleOpenEditCampaign = useCallback(
    (row) => {
      setEditingCampaign(row);
      campaignDialog.onTrue();
    },
    [campaignDialog]
  );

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
          id: `EML-${Date.now().toString().slice(-4)}`,
          status,
          sentAt,
          delivered: 0,
          opened: 0,
          clicked: 0,
          bounced: 0,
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
    toast.success(`"${row.name}" is sending to ${row.segment}`);
  }, []);

  const handleCancelCampaign = useCallback((row) => {
    setCampaigns((prev) => prev.map((campaign) => (campaign.id === row.id ? { ...campaign, status: 'Cancelled' } : campaign)));
    toast.success('Campaign cancelled');
  }, []);

  const handleRequestCampaignDelete = useCallback(
    (row) => {
      setCampaignToDelete(row);
      confirmCampaignDelete.onTrue();
    },
    [confirmCampaignDelete]
  );

  const handleConfirmCampaignDelete = useCallback(() => {
    setCampaigns((prev) => prev.filter((campaign) => campaign.id !== campaignToDelete.id));
    toast.success('Campaign deleted');
    confirmCampaignDelete.onFalse();
    setCampaignToDelete(null);
  }, [campaignToDelete, confirmCampaignDelete]);

  // ----- templates -------------------------------------------------------

  const handleOpenAddTemplate = useCallback(() => {
    setEditingTemplate(null);
    templateDialog.onTrue();
  }, [templateDialog]);

  const handleOpenEditTemplate = useCallback(
    (template) => {
      setEditingTemplate(template);
      templateDialog.onTrue();
    },
    [templateDialog]
  );

  const handleSaveTemplate = useCallback(
    (payload) => {
      const duplicateName = templates.some((template) => template.name.toLowerCase() === payload.name.toLowerCase() && template.id !== editingTemplate?.id);

      if (duplicateName) {
        return { ok: false, error: `A template named "${payload.name}" already exists.` };
      }

      if (editingTemplate) {
        setTemplates((prev) =>
          prev.map((template) => (template.id === editingTemplate.id ? { ...template, ...payload, updatedAt: new Date().toISOString(), updatedBy: 'Sarah Whitfield' } : template))
        );

        // Campaigns show the template name, so a rename has to follow through.
        setCampaigns((prev) => prev.map((campaign) => (campaign.templateId === editingTemplate.id ? { ...campaign, templateName: payload.name } : campaign)));

        toast.success('Template saved');
        return { ok: true };
      }

      setTemplates((prev) => [{ ...payload, id: `TPL-${Date.now().toString().slice(-4)}`, updatedAt: new Date().toISOString(), updatedBy: 'Sarah Whitfield' }, ...prev]);

      toast.success('Template created');
      return { ok: true };
    },
    [editingTemplate, templates]
  );

  const handleDuplicateTemplate = useCallback((template) => {
    setTemplates((prev) => [
      {
        ...template,
        id: `TPL-${Date.now().toString().slice(-4)}`,
        name: `${template.name} (copy)`,
        status: 'Draft',
        updatedAt: new Date().toISOString(),
        updatedBy: 'Sarah Whitfield',
      },
      ...prev,
    ]);
    toast.success('Template duplicated as a draft');
  }, []);

  const handleRequestTemplateDelete = useCallback(
    (template) => {
      setTemplateToDelete(template);
      confirmTemplateDelete.onTrue();
    },
    [confirmTemplateDelete]
  );

  const templateUsageCount = useMemo(
    () => (templateToDelete ? campaigns.filter((campaign) => campaign.templateId === templateToDelete.id).length : 0),
    [campaigns, templateToDelete]
  );

  const handleConfirmTemplateDelete = useCallback(() => {
    // A template still backing a campaign cannot be removed, or that
    // campaign would have nothing to send.
    if (templateUsageCount > 0) {
      toast.error(`"${templateToDelete.name}" is still used by ${templateUsageCount} campaign(s).`);
      confirmTemplateDelete.onFalse();
      setTemplateToDelete(null);
      return;
    }

    setTemplates((prev) => prev.filter((template) => template.id !== templateToDelete.id));
    toast.success('Template deleted');
    confirmTemplateDelete.onFalse();
    setTemplateToDelete(null);
  }, [confirmTemplateDelete, templateToDelete, templateUsageCount]);

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <CustomBreadcrumbs
          heading="Email Campaigns"
          links={[{ name: 'Dashboard', href: paths.adminDashboard.root }, { name: 'Marketing' }, { name: 'Email Campaigns' }]}
          sx={{ mb: 0 }}
        />

        <MarketingPageHeader
          title="Email campaigns"
          description="Build a campaign on a published template, target an audience segment, and schedule the send. Open and click rates land here afterwards."
          actionLabel="New campaign"
          onAction={handleOpenAddCampaign}
        />

        <MarketingStatsCards items={statsItems} />

        <MarketingTableShell
          tableState={tableState}
          headLabel={EMAIL_TABLE_HEAD}
          minWidth={1550}
          renderRow={(row, serialNumber) => (
            <MarketingEmailTableRow
              key={row.id}
              row={row}
              serialNumber={serialNumber}
              onEditRow={() => handleOpenEditCampaign(row)}
              onSendRow={() => handleSendCampaign(row)}
              onCancelRow={() => handleCancelCampaign(row)}
              onDeleteRow={() => handleRequestCampaignDelete(row)}
            />
          )}
        />

        <MarketingEmailTemplateLibrary
          templates={templates}
          onCreate={handleOpenAddTemplate}
          onEdit={handleOpenEditTemplate}
          onDuplicate={handleDuplicateTemplate}
          onDelete={handleRequestTemplateDelete}
        />
      </Box>

      <MarketingEmailFormDialog
        open={campaignDialog.value}
        mode={editingCampaign ? 'edit' : 'add'}
        initialValues={editingCampaign}
        templates={templates}
        onClose={campaignDialog.onFalse}
        onSave={handleSaveCampaign}
        onExited={() => setEditingCampaign(null)}
      />

      <MarketingEmailTemplateEditor
        open={templateDialog.value}
        mode={editingTemplate ? 'edit' : 'add'}
        initialValues={editingTemplate}
        onClose={templateDialog.onFalse}
        onSave={handleSaveTemplate}
        onExited={() => setEditingTemplate(null)}
      />

      <ConfirmDialog
        open={confirmCampaignDelete.value}
        onClose={confirmCampaignDelete.onFalse}
        title="Delete email campaign"
        content={
          <>
            Are you sure you want to delete <strong>{campaignToDelete?.name}</strong>? Its engagement history will be removed with it.
          </>
        }
        action={
          <Button variant="contained" color="error" onClick={handleConfirmCampaignDelete}>
            Delete
          </Button>
        }
      />

      <ConfirmDialog
        open={confirmTemplateDelete.value}
        onClose={confirmTemplateDelete.onFalse}
        title="Delete email template"
        content={
          templateUsageCount > 0 ? (
            <>
              <strong>{templateToDelete?.name}</strong> is still used by {templateUsageCount} campaign(s) and cannot be deleted. Point those campaigns at another template first.
            </>
          ) : (
            <>
              Are you sure you want to delete <strong>{templateToDelete?.name}</strong>? This cannot be undone.
            </>
          )
        }
        action={
          <Button variant="contained" color="error" onClick={handleConfirmTemplateDelete} disabled={templateUsageCount > 0}>
            Delete
          </Button>
        }
      />
    </>
  );
}
