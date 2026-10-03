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

import {
  COMMISSION_ACTION_META,
  COMMISSION_SEVERITY_COLOR,
  COMMISSION_TYPE_COLOR,
  COMMISSION_TYPE_ICON,
  EXPERIMENT_STATUS_COLOR,
  fPct,
  fUsd,
  getExperimentLift,
} from '../commission-master-config';
import { canConclude, getHistoryForRule } from '../mocks/commission-register';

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

const fCount = (value) => new Intl.NumberFormat('en-US').format(value ?? 0);

// ----------------------------------------------------------------------
// The per-type detail. Every item shares the header; only this part
// differs, which is why the list needs no extra columns and the module
// needs no tabs.
// ----------------------------------------------------------------------

function TypeDetail({ item }) {
  const raw = item.raw || {};

  if (item.type === 'Rule') {
    const history = getHistoryForRule(item.id);

    return (
      <Stack spacing={2.5}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Rate" value={item.value} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Minimum fee" value={raw.minFee ? fUsd(raw.minFee) : 'None'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Charged as" value={raw.commissionType === 'percentage' ? 'Percentage' : 'Flat amount'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Effective from" value={raw.effectiveFrom ? fDisplayDate(raw.effectiveFrom) : '—'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Effective to" value={raw.effectiveTo ? fDisplayDate(raw.effectiveTo) : 'Open-ended'} color={raw.effectiveTo ? 'warning.main' : undefined} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Created by" value={raw.createdBy} />
          </Grid>
        </Grid>

        {!!history.length && (
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Change history
            </Typography>

            <Stack spacing={1.5}>
              {history.map((entry) => (
                <Stack key={entry.id} direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2">
                      {entry.field}: {entry.from} → {entry.to}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Effective {fDisplayDate(entry.effectiveFrom)} · {entry.changedBy}
                    </Typography>
                  </Box>

                  <Label variant="soft" color="default">
                    {fDisplayDate(entry.changedAt)}
                  </Label>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}
      </Stack>
    );
  }

  if (item.type === 'Change') {
    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="What changed" value={raw.field} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="From" value={raw.from} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="To" value={raw.to} color="success.main" />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Effective from" value={fDisplayDate(raw.effectiveFrom)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Recorded" value={fDisplayDateTime(raw.changedAt)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Rule" value={raw.ruleId} />
          </Grid>
        </Grid>

        {raw.note && (
          <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
              Reason given
            </Typography>
            <Typography variant="body2">{raw.note}</Typography>
          </Box>
        )}
      </Stack>
    );
  }

  if (item.type === 'Fee') {
    if (item.isTax) {
      return (
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Rate" value={fPct(raw.rate)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Country" value={raw.country} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Registration" value={raw.registrationId} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Collected" value={raw.enabled ? 'Yes' : 'No'} color={raw.enabled ? 'success.main' : 'text.disabled'} />
          </Grid>
        </Grid>
      );
    }

    // A worked example makes a fee concrete far faster than its rate does
    const config = raw.config || {};
    const sample = 1000;
    const serviceFee = Math.min((sample * (config.serviceFeePct || 0)) / 100, config.serviceFeeCap || Infinity);
    const processing = (sample * (config.paymentProcessingPct || 0)) / 100 + (config.paymentProcessingFlat || 0);

    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Current value" value={item.value} />
          </Grid>
          {raw.cap != null && (
            <Grid xs={6} sm={4}>
              <Fact label="Capped at" value={fUsd(raw.cap)} />
            </Grid>
          )}
          <Grid xs={6} sm={4}>
            <Fact label="Charged to" value="Customer" />
          </Grid>
        </Grid>

        <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
            On a {fUsd(sample)} booking
          </Typography>

          <Stack spacing={0.75}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2">Service fee</Typography>
              <Typography variant="body2">{fUsd(serviceFee)}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2">Booking fee</Typography>
              <Typography variant="body2">{fUsd(config.bookingFee)}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Payment processing
              </Typography>
              <Typography variant="body2" color="text.secondary">
                −{fUsd(processing)}
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </Stack>
    );
  }

  if (item.type === 'Experiment') {
    const metrics = raw.metrics;
    const lift = getExperimentLift(raw);

    return (
      <Stack spacing={2.5}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Control rate" value={fPct(raw.controlValue)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Variant rate" value={fPct(raw.variantValue)} color="primary.main" />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Traffic split" value={`${raw.trafficPct}% on variant`} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Segment" value={raw.segmentLabel} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Category" value={raw.category} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Status" value={raw.status} />
          </Grid>
        </Grid>

        {metrics ? (
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Commission earned
              </Typography>
              <Label variant="soft" color={lift > 0 ? 'success' : 'error'}>
                {lift > 0 ? '+' : ''}
                {lift?.toFixed(1)}% vs control
              </Label>
            </Stack>

            <Stack spacing={1.5}>
              <Box>
                <Stack direction="row" justifyContent="space-between" sx={{ typography: 'body2', mb: 0.5 }}>
                  <span>Control · {fPct(raw.controlValue)}</span>
                  <span>{fUsd(metrics.controlCommission)}</span>
                </Stack>
                <LinearProgress variant="determinate" value={100} color="inherit" sx={{ height: 6, borderRadius: 1, opacity: 0.4 }} />
              </Box>

              <Box>
                <Stack direction="row" justifyContent="space-between" sx={{ typography: 'body2', mb: 0.5 }}>
                  <span>Variant · {fPct(raw.variantValue)}</span>
                  <span>{fUsd(metrics.variantCommission)}</span>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(100, (metrics.variantCommission / metrics.controlCommission) * 100)}
                  color={lift > 0 ? 'success' : 'error'}
                  sx={{ height: 6, borderRadius: 1 }}
                />
              </Box>
            </Stack>

            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid xs={6}>
                <Fact label="Bookings" value={`${fCount(metrics.controlBookings)} → ${fCount(metrics.variantBookings)}`} />
              </Grid>
              {!!metrics.controlListings && (
                <Grid xs={6}>
                  <Fact label="Listings won" value={`${fCount(metrics.controlListings)} → ${fCount(metrics.variantListings)}`} />
                </Grid>
              )}
            </Grid>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No results yet — this experiment has not started.
          </Typography>
        )}

        <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
          <Typography variant="body2">{raw.note}</Typography>
        </Box>
      </Stack>
    );
  }

  return null;
}

// ----------------------------------------------------------------------

export function CommissionDetailModal({ item, open, onClose, onAction, onConclude }) {
  if (!item) return null;

  const actionMeta = item.action ? COMMISSION_ACTION_META[item.action] : null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(item.id);
    toast.success('ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{item.name}</Typography>

              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>

              <Label variant="soft" color={item.isExperiment ? EXPERIMENT_STATUS_COLOR[item.raw.status] : COMMISSION_SEVERITY_COLOR[item.severity] || 'default'}>
                {item.status}
              </Label>
            </Stack>

            <Typography variant="body2" color="text.secondary">
              {item.subtitle}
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
              <Label variant="soft" color={COMMISSION_TYPE_COLOR[item.type]} startIcon={<Iconify icon={COMMISSION_TYPE_ICON[item.type]} />}>
                {item.type}
              </Label>
            </Box>
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Applies to" value={item.scope} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Rate / value" value={item.value} />
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          <Section title="Details">
            <TypeDetail item={item} />
          </Section>

          <Divider />

          <Section title="Last change">
            <Typography variant="body2" color="text.secondary">
              {item.changedAt ? `${fDisplayDateTime(item.changedAt)} · ${item.updatedBy}` : `Set by ${item.updatedBy}`}
            </Typography>
          </Section>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ borderTop: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        {canConclude(item) && (
          <Button color="secondary" variant="soft" startIcon={<Iconify icon="solar:flag-bold" width={18} />} onClick={() => onConclude(item)}>
            Conclude
          </Button>
        )}

        <Box sx={{ flexGrow: 1 }} />

        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>

        {actionMeta && (
          <Button variant="contained" color={actionMeta.buttonColor ?? actionMeta.color} startIcon={<Iconify icon={actionMeta.icon} width={18} />} onClick={() => onAction(item)}>
            {actionMeta.label}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

CommissionDetailModal.propTypes = {
  item: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
  onConclude: PropTypes.func.isRequired,
};
