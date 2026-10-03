import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { ActivityTimeline } from 'src/components/activity-timeline';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { fDisplayDate } from 'src/utils/format-time';

import { getRiskScoreColor, STATUS_COLOR } from '../compliance-risk-config';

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

export function RiskFlagDetailModal({ flag, open, onClose, onStartReview, onClear, onEscalate, onSuspend }) {
  if (!flag) return null;

  const canStartReview = flag.status === 'New';
  const canActOn = ['New', 'Reviewing'].includes(flag.status);
  const canSuspend = ['New', 'Reviewing', 'Escalated'].includes(flag.status);

  const handleCopyId = () => {
    navigator.clipboard.writeText(flag.id);
    toast.success('Flag ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{flag.id}</Typography>
              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>
              <Label variant="filled" color={STATUS_COLOR[flag.status] || 'default'}>
                {flag.status}
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {flag.flagType} · {flag.entityType}: {flag.entityName}
            </Typography>
          </Stack>

          <IconButton onClick={onClose}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Related Transaction
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {flag.relatedTransactionId || '—'}
            </Typography>
          </Grid>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Triggered
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {fDisplayDate(flag.triggeredAt)}
            </Typography>
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
          {canStartReview && (
            <Button size="small" variant="outlined" color="info" startIcon={<Iconify icon="solar:user-check-bold" />} onClick={onStartReview}>
              Start Review
            </Button>
          )}
          {canActOn && (
            <Button size="small" variant="outlined" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />} onClick={onClear}>
              Clear Flag
            </Button>
          )}
          {canActOn && (
            <Button size="small" variant="outlined" color="warning" startIcon={<Iconify icon="solar:flag-bold" />} onClick={onEscalate}>
              Escalate
            </Button>
          )}
          {/* {canSuspend && (
            <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:shield-cross-bold" />} onClick={onSuspend}>
              Suspend Account
            </Button>
          )} */}
        </Stack>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Scrollbar sx={{ maxHeight: '50vh' }}>
          <Stack spacing={3} sx={{ p: 3 }}>
            <SectionCard title="Why this was flagged">
              <Typography variant="body2" color="text.secondary">
                {flag.detail}
              </Typography>
            </SectionCard>

            <Divider />

            <SectionCard title="Assignment">
              <Typography variant="body2" color="text.secondary">
                {flag.reviewedBy ? (
                  <>
                    Reviewed by <strong>{flag.reviewedBy}</strong>
                  </>
                ) : (
                  'Not yet picked up for review'
                )}
              </Typography>
            </SectionCard>

            <Divider />

            <SectionCard title="Activity Timeline">
              <ActivityTimeline auditLog={flag.auditLog} />
            </SectionCard>
          </Stack>
        </Scrollbar>
      </DialogContent>
    </Dialog>
  );
}

RiskFlagDetailModal.propTypes = {
  flag: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onStartReview: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  onEscalate: PropTypes.func.isRequired,
  onSuspend: PropTypes.func.isRequired,
};
