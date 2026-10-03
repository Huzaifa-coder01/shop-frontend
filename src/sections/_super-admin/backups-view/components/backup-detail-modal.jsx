import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { ACTION_META, SEVERITY_COLOR, TYPE_COLOR, TYPE_ICON, fCount, fDuration, fGb, getDaysSince } from '../backups-config';
import { canPause } from '../mocks/backups-register';

// ----------------------------------------------------------------------

function Section({ title, children }) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function Fact({ label, value, color }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
        {label}
      </Typography>
      <Typography variant="body2" color={color} sx={{ wordBreak: 'break-word' }}>
        {value ?? '—'}
      </Typography>
    </Box>
  );
}

// ----------------------------------------------------------------------
// The per-type detail. Every job shares the header and the last run;
// only this part differs, which is why the list needs no extra columns.
// ----------------------------------------------------------------------

function TypeDetail({ item }) {
  const raw = item.raw || {};

  if (item.type === 'Backup') {
    // Point-in-time restore describes a window, not a single copy
    if (item.isPitr) {
      return (
        <Stack spacing={2}>
          <Grid container spacing={2}>
            <Grid xs={6} sm={4}>
              <Fact label="Window" value={`${raw.windowDays} days`} />
            </Grid>
            <Grid xs={6} sm={4}>
              <Fact label="Granularity" value={raw.granularity} />
            </Grid>
            <Grid xs={6} sm={4}>
              <Fact label="Oldest point" value={fDisplayDate(raw.oldestPoint)} />
            </Grid>
            <Grid xs={6} sm={4}>
              <Fact label="Newest point" value={fDisplayDateTime(raw.newestPoint)} />
            </Grid>
          </Grid>

          <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
              Last used
            </Typography>
            <Typography variant="body2">{raw.lastUsedReason}</Typography>
            <Typography variant="caption" color="text.secondary">
              {fDisplayDate(raw.lastUsedAt)} · {raw.lastUsedBy}
            </Typography>
          </Box>
        </Stack>
      );
    }

    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Size" value={fGb(raw.sizeGb)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Took" value={fDuration(raw.durationMinutes)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Encrypted" value={raw.encrypted ? 'Yes' : 'No'} color={raw.encrypted ? 'success.main' : 'error.main'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Retention" value={raw.retentionDays ? `${raw.retentionDays} days` : 'Per policy'} />
          </Grid>
          <Grid xs={12} sm={8}>
            <Fact label="Destination" value={raw.destination} />
          </Grid>
        </Grid>

        {raw.failureReason && (
          <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'error.lighter' }}>
            <Typography variant="body2" color="error.darker">
              {raw.failureReason}
            </Typography>
          </Box>
        )}

        {raw.restoredAt && (
          <Typography variant="caption" color="text.secondary">
            Restore requested {fDisplayDateTime(raw.restoredAt)} by {raw.restoredBy}
          </Typography>
        )}
      </Stack>
    );
  }

  if (item.type === 'Export') {
    return (
      <Grid container spacing={2}>
        <Grid xs={6} sm={4}>
          <Fact label="Format" value={raw.format} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Tables" value={fCount(raw.tables)} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Rows" value={raw.rows ? fCount(raw.rows) : 'Varies per subject'} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Size" value={fGb(raw.sizeGb)} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Link expires" value={raw.expiresAt ? fDisplayDate(raw.expiresAt) : '—'} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Generated" value={`${getDaysSince(raw.lastRunAt)} days ago`} />
        </Grid>
      </Grid>
    );
  }

  if (item.type === 'Policy') {
    return (
      <Stack spacing={2}>
        <Stack spacing={1.5}>
          {(raw.tiers || []).map((tier) => (
            <Stack key={tier.label} direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2">{tier.label}</Typography>
              <Label variant="soft" color="default">
                {tier.keep}
              </Label>
            </Stack>
          ))}
        </Stack>

        <Grid container spacing={2}>
          {raw.totalStoredGb != null && (
            <Grid xs={6}>
              <Fact label="Currently stored" value={fGb(raw.totalStoredGb)} />
            </Grid>
          )}
          {raw.restoreHours != null && (
            <Grid xs={6}>
              <Fact label="Archive restore time" value={`${raw.restoreHours} hours`} />
            </Grid>
          )}
        </Grid>
      </Stack>
    );
  }

  if (item.type === 'Recovery') {
    // Deleted-record recovery lists what can still be brought back
    if (item.isDeletedRecovery) {
      return (
        <Stack spacing={2}>
          <Grid container spacing={2}>
            <Grid xs={6} sm={4}>
              <Fact label="Grace window" value={`${raw.graceDays} days`} />
            </Grid>
            <Grid xs={6} sm={4}>
              <Fact label="Recoverable now" value={fCount(raw.recoverableNow)} />
            </Grid>
            <Grid xs={6} sm={4}>
              <Fact label="Expiring this week" value={fCount(raw.expiringThisWeek)} color={raw.expiringThisWeek > 0 ? 'warning.main' : undefined} />
            </Grid>
          </Grid>

          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              What can be recovered
            </Typography>

            <Stack spacing={1}>
              {(raw.breakdown || []).map((entry) => (
                <Stack key={entry.label} direction="row" justifyContent="space-between">
                  <Typography variant="body2">{entry.label}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {fCount(entry.count)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Stack>
      );
    }

    const sinceTest = getDaysSince(raw.lastTestedAt);

    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Runbook version" value={raw.version} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Steps" value={raw.steps} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Target RTO" value={fDuration(raw.rtoMinutes)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Target RPO" value={fDuration(raw.rpoMinutes)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Last drill" value={`${sinceTest} days ago`} color={item.severity === 'attention' ? 'warning.main' : undefined} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Drill result" value={raw.lastResult} color={raw.lastResult === 'Passed' ? 'success.main' : 'error.main'} />
          </Grid>
        </Grid>

        {raw.lastDurationMinutes != null && (
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ typography: 'body2', mb: 0.5 }}>
              <span>Last drill against target</span>
              <Box component="span" sx={{ color: raw.lastDurationMinutes <= raw.rtoMinutes ? 'success.main' : 'warning.main' }}>
                {fDuration(raw.lastDurationMinutes)} of {fDuration(raw.rtoMinutes)}
              </Box>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={Math.min(100, (raw.lastDurationMinutes / raw.rtoMinutes) * 100)}
              color={raw.lastDurationMinutes <= raw.rtoMinutes ? 'success' : 'warning'}
              sx={{ height: 6, borderRadius: 1 }}
            />
          </Box>
        )}
      </Stack>
    );
  }

  if (item.type === 'Migration') {
    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Template" value={raw.template ?? 'One-off, no template'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Rows processed" value={fCount(raw.rowsProcessed)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Rows rejected" value={fCount(raw.rowsFailed)} color={raw.rowsFailed ? 'warning.main' : undefined} />
          </Grid>
        </Grid>

        {raw.failureReason && (
          <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
            <Typography variant="body2" color="text.secondary">
              {raw.failureReason}
            </Typography>
          </Box>
        )}
      </Stack>
    );
  }

  if (item.type === 'Environment') {
    return (
      <Grid container spacing={2}>
        <Grid xs={6} sm={4}>
          <Fact label="Target" value={raw.scope} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Size" value={fGb(raw.sizeGb)} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Takes" value={fDuration(raw.durationMinutes)} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact
            label="Personal data"
            value={raw.synthetic ? 'Synthetic only' : raw.masked ? 'Masked' : 'Unmasked'}
            color={raw.masked || raw.synthetic ? 'success.main' : 'error.main'}
          />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Last cloned" value={`${getDaysSince(raw.lastRunAt)} days ago`} />
        </Grid>
      </Grid>
    );
  }

  return null;
}

// ----------------------------------------------------------------------

export function BackupDetailModal({ backup, open, onClose, onAction, onPause }) {
  if (!backup) return null;

  const actionMeta = backup.action ? ACTION_META[backup.action] : null;
  const pausable = canPause(backup);

  const handleCopyId = () => {
    navigator.clipboard.writeText(backup.id);
    toast.success('Job ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{backup.name}</Typography>

              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>

              <Label variant="soft" color={SEVERITY_COLOR[backup.severity] || 'default'}>
                {backup.status}
              </Label>
            </Stack>

            <Typography variant="body2" color="text.secondary">
              {backup.subtitle}
            </Typography>
          </Stack>

          <IconButton onClick={onClose}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Type
            </Typography>
            <Box>
              <Label variant="soft" color={TYPE_COLOR[backup.type]} startIcon={<Iconify icon={TYPE_ICON[backup.type]} />}>
                {backup.type}
              </Label>
            </Box>
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Covers" value={backup.scope} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Schedule" value={backup.cadence} />
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          <Section title="Details">
            <TypeDetail item={backup} />
          </Section>

          <Divider />

          <Section title="Last run">
            <Typography variant="body2" color="text.secondary">
              {backup.lastRunAt ? `${fDisplayDateTime(backup.lastRunAt)} · ${backup.owner}` : 'Has never run'}
            </Typography>
          </Section>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ borderTop: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        {pausable && (
          <Button color={backup.raw.enabled ? 'warning' : 'success'} variant="soft" onClick={() => onPause(backup)}>
            {backup.raw.enabled ? 'Pause Schedule' : 'Resume Schedule'}
          </Button>
        )}

        <Box sx={{ flexGrow: 1 }} />

        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>

        {actionMeta && (
          <Button variant="contained" color={actionMeta.color} startIcon={<Iconify icon={actionMeta.icon} width={18} />} onClick={() => onAction(backup)}>
            {actionMeta.label}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

BackupDetailModal.propTypes = {
  backup: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
  onPause: PropTypes.func.isRequired,
};
