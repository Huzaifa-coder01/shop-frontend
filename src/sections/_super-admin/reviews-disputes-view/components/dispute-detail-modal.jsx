import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { ActivityTimeline } from 'src/components/activity-timeline';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { fDisplayDate } from 'src/utils/format-time';

import { isReviewDueOverdue, STATUS_COLOR, TYPE_COLOR } from '../reviews-disputes-config';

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

export function DisputeDetailModal({ dispute, open, onClose }) {
  if (!dispute) return null;

  const overdue = isReviewDueOverdue(dispute);
  const canSubmitEvidence = ['Pending', 'Needs Edit'].includes(dispute.status);
  const canDecide = ['Pending', 'Needs Edit', 'Escalated'].includes(dispute.status);
  const canEscalate = ['Pending', 'Needs Edit', 'Escalated'].includes(dispute.status);

  const handleCopyId = () => {
    navigator.clipboard.writeText(dispute.id);
    toast.success('Review ID copied to clipboard');
  };

  const handleSubmitEvidence = () => toast.success(`Review ${dispute.id} moved to edit queue`);
  const handleMarkWon = () => toast.success(`${dispute.id} approved`);
  const handleMarkLost = () => toast.success(`${dispute.id} rejected`);
  const handleEscalate = () => toast.success(`${dispute.id} escalated to Trust & Safety`);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{dispute.id}</Typography>
              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>
              <Label variant="filled" color={STATUS_COLOR[dispute.status] || 'default'}>
                {dispute.status}
              </Label>
              <Label variant="soft" color={TYPE_COLOR[dispute.type] || 'default'}>
                {dispute.type}
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {dispute.reasonCode} · {dispute.product} · Reviewer {dispute.reviewer}
            </Typography>
          </Stack>

          <IconButton onClick={onClose}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              Rating
            </Typography>
            <Typography variant="h6">{dispute.rating}/5</Typography>
          </Grid>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              Product
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {dispute.product}
            </Typography>
          </Grid>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              Last Action
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {fDisplayDate(dispute.updatedAt)}
            </Typography>
          </Grid>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              Due By
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }} color={overdue ? 'error.main' : 'text.primary'}>
              {dispute.moderationDueAt ? fDisplayDate(dispute.moderationDueAt) : 'N/A'}
            </Typography>
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
          {canSubmitEvidence && (
            <Button size="small" variant="outlined" color="info" startIcon={<Iconify icon="solar:upload-bold" />} onClick={handleSubmitEvidence}>
              Edit Review
            </Button>
          )}
          {canDecide && (
            <Button size="small" variant="outlined" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />} onClick={handleMarkWon}>
              Approve
            </Button>
          )}
          {canDecide && (
            <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:close-circle-bold" />} onClick={handleMarkLost}>
              Reject
            </Button>
          )}
          {canEscalate && (
            <Button size="small" variant="outlined" color="warning" startIcon={<Iconify icon="solar:flag-bold" />} onClick={handleEscalate}>
              Escalate
            </Button>
          )}
        </Stack>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Scrollbar sx={{ maxHeight: '50vh' }}>
          <Stack spacing={3} sx={{ p: 3 }}>
            <SectionCard title="Assignment">
              <Typography variant="body2" color="text.secondary">
                Currently assigned to <strong>{dispute.assignedTo}</strong>
              </Typography>
            </SectionCard>

            <Divider />

            <SectionCard title="Activity Timeline">
              <ActivityTimeline auditLog={dispute.auditLog} />
            </SectionCard>
          </Stack>
        </Scrollbar>
      </DialogContent>
    </Dialog>
  );
}

DisputeDetailModal.propTypes = {
  dispute: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
