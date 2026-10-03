import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { STATUS_COLOR, getVariance } from '../reconciliation-config';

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

const money = (value) => `£${Number(value || 0).toLocaleString()}`;

// ----------------------------------------------------------------------
// Read-only — a completed run is a record of what the two sides said at
// the time, so this modal explains the difference rather than editing it.
// Resolving a run is done from the row action in the list.
// ----------------------------------------------------------------------

export function ReconciliationDetailModal({ run, open, onClose }) {
  if (!run) return null;

  const variance = getVariance(run);

  const handleCopyId = () => {
    navigator.clipboard.writeText(run.id);
    toast.success('Run ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{run.id}</Typography>
              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>
              <Label variant="soft" color={STATUS_COLOR[run.status] || 'default'}>
                {run.status}
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {run.gateway} · {fDisplayDate(run.periodStart)} — {fDisplayDate(run.periodEnd)}
            </Typography>
          </Stack>

          <IconButton onClick={onClose}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Gateway Total
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {money(run.gatewayTotal)}
            </Typography>
          </Grid>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Ledger Total
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {money(run.ledgerTotal)}
            </Typography>
          </Grid>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Variance
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }} color={variance === 0 ? 'success.main' : 'error.main'}>
              {variance > 0 ? '+' : ''}
              {money(variance)}
            </Typography>
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          <SectionCard title="Matching">
            <Typography variant="body2" color="text.secondary">
              {run.matched} line{run.matched === 1 ? '' : 's'} matched
              {run.unmatched > 0 ? `, ${run.unmatched} left unmatched` : ' with nothing outstanding'}.
            </Typography>
          </SectionCard>

          <Divider />

          <SectionCard title="Affected Records">
            <Typography variant="body2" color="text.secondary">
              {run.reference}
            </Typography>
          </SectionCard>

          <Divider />

          <SectionCard title="What happened">
            <Typography variant="body2" color="text.secondary">
              {run.details}
            </Typography>
          </SectionCard>

          <Divider />

          <SectionCard title="Run">
            <Typography variant="body2" color="text.secondary">
              Completed {fDisplayDateTime(run.timestamp)} by {run.runBy}
            </Typography>
          </SectionCard>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

ReconciliationDetailModal.propTypes = {
  run: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
