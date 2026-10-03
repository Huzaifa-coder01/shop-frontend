import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { FlagForReviewDialog } from 'src/components/flag-for-review/flag-for-review-dialog';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDateTime, fToNow } from 'src/utils/format-time';

import { STATUS_COLOR } from '../payouts-config';
import { PayoutMemberTable } from './payout-member-table';

function SectionCard({ title, children }) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function InfoRow({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between" sx={{ py: 0.5 }}>
      <Box component="span" sx={{ typography: 'body2', color: 'text.secondary' }}>
        {label}
      </Box>
      <Box component="span" sx={{ typography: 'subtitle2', textAlign: 'right' }}>
        {value}
      </Box>
    </Stack>
  );
}

export function PayoutDetailModal({ payout, open, onClose }) {
  const flagDialog = useBoolean();

  if (!payout) return null;

  const commissionAmount = payout.commissionAmount ?? payout.feeCollected ?? 0;
  const serviceFee = payout.serviceFee ?? 0;
  const tax = payout.tax ?? 0;
  const netAmount = payout.netPayout ?? Math.max((payout.totalAmount || 0) - commissionAmount - serviceFee - tax, 0);
  const feePercentage = payout.totalAmount ? ((commissionAmount / payout.totalAmount) * 100).toFixed(2) : '0.00';
  const hasFailedMember = payout.members.some((currentMember) => currentMember.status === 'Failed' || currentMember.status === 'Disputed');

  const handleCopyId = () => {
    navigator.clipboard.writeText(payout.id);
    toast.success('Payment ID copied to clipboard');
  };

  const handleRetry = () => toast.success(`Retry triggered for failed payouts on ${payout.id}`);
  const handleRefund = () => toast.success(`Refund processed for ${payout.id}`);
  const handleCancel = () => toast.success(`${payout.id} hold released manually`);
  const handleFlagSubmit = (data) => toast.success(`${payout.id} flagged for review — ${data.flagType}`);

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
        <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
            <Stack spacing={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h6">{payout.id}</Typography>
                <Tooltip title="Copy ID">
                  <IconButton size="small" onClick={handleCopyId}>
                    <Iconify icon="solar:copy-bold" width={16} />
                  </IconButton>
                </Tooltip>
                <Label variant="soft" color="default">
                  {payout.type}
                </Label>
                <Label variant="filled" color={STATUS_COLOR[payout.status] || 'default'}>
                  {payout.status}
                </Label>
              </Stack>
              <Typography variant="body2" color="text.secondary">
                {payout.title} · {payout.category || 'Payout'} · Payee {payout.ownerName || payout.initiatedByName}
              </Typography>
            </Stack>

            <IconButton onClick={onClose}>
              <Iconify icon="mingcute:close-line" />
            </IconButton>
          </Stack>

          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                Gross Amount
              </Typography>
              <Typography variant="h6">£{Number(payout.totalAmount || 0).toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                Commission
              </Typography>
              <Typography variant="h6">£{Number(commissionAmount).toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                Net Payout
              </Typography>
              <Typography variant="h6">£{Number(netAmount).toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                {payout.completedAt ? 'Updated' : 'In Progress'}
              </Typography>
              <Typography variant="subtitle1">{payout.completedAt ? fDisplayDateTime(payout.completedAt) : `${fToNow(payout.createdAt)} elapsed`}</Typography>
            </Grid>
          </Grid>

          <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
            {hasFailedMember && (
              <Button size="small" variant="outlined" color="warning" startIcon={<Iconify icon="solar:refresh-bold" />} onClick={handleRetry}>
                Retry Failed Payouts
              </Button>
            )}
            {payout.status === 'Paid' && (
              <Button size="small" variant="outlined" color="secondary" startIcon={<Iconify icon="solar:card-transfer-bold" />} onClick={handleRefund}>
                Process Refund
              </Button>
            )}
            {(payout.status === 'Pending' || payout.status === 'Created') && (
              <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:close-circle-bold" />} onClick={handleCancel}>
                Release Hold
              </Button>
            )}
            <Button size="small" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:flag-bold" />} onClick={flagDialog.onTrue}>
              Flag for Review
            </Button>
          </Stack>
        </Box>

        <DialogContent sx={{ p: 0 }}>
          <Scrollbar sx={{ maxHeight: '60vh' }}>
            <Stack spacing={3} sx={{ p: 3 }}>
              <SectionCard title="Per-Member Breakdown">
                <PayoutMemberTable members={payout.members} />
              </SectionCard>

              <Divider />

              <SectionCard title="Payout & Rule Detail">
                {payout.paymentMethod && <InfoRow label="Settlement Method" value={payout.paymentMethod || '—'} />}
                <InfoRow label="Approved By" value={payout.approvedBy || 'Not yet approved'} />
                <InfoRow label="Release Rule" value={payout.releaseRule || '—'} />
                <InfoRow label="Payout Schedule" value={payout.payoutSchedule || 'Instant'} />
                <InfoRow label="Manual Reason" value={payout.manualReason || '—'} />
              </SectionCard>

              <Divider />

              <SectionCard title="Commission Breakdown">
                <InfoRow label="Commission" value={`£${Number(commissionAmount).toLocaleString()}`} />
                <InfoRow label="Commission Rate" value={`${feePercentage}%`} />
                <InfoRow label="Service Fee" value={`£${Number(serviceFee).toLocaleString()}`} />
                <InfoRow label="Tax" value={`£${Number(tax).toLocaleString()}`} />
                <InfoRow label="Fee Rule" value={payout.feeRuleLabel || 'Global commission'} />
              </SectionCard>

              <Divider />

              <SectionCard title="Notifications Sent">
                {payout.notificationsSent?.length ? (
                  <Stack spacing={1}>
                    {payout.notificationsSent.map((notification) => (
                      <Stack key={`${notification.recipient}-${notification.timestamp}`} direction="row" spacing={1} alignItems="center" sx={{ typography: 'body2' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'fontWeightMedium' }}>
                          {notification.type}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          → {notification.recipient} →
                        </Typography>
                        <Chip size="small" label={notification.deliveryStatus} color={notification.deliveryStatus === 'Delivered' ? 'success' : 'default'} />
                        <Typography variant="caption" color="text.disabled">
                          {fDisplayDateTime(notification.timestamp)}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No notifications sent.
                  </Typography>
                )}
              </SectionCard>
            </Stack>
          </Scrollbar>
        </DialogContent>
      </Dialog>

      <FlagForReviewDialog open={flagDialog.value} onClose={flagDialog.onFalse} onSubmit={handleFlagSubmit} recordLabel={`${payout.id} · ${payout.groupName || ''}`} />
    </>
  );
}

PayoutDetailModal.propTypes = {
  payout: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
