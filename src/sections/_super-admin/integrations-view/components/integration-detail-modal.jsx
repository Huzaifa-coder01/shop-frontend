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
import { fDisplayDateTime } from 'src/utils/format-time';

import { ACTION_META, SEVERITY_COLOR, TYPE_COLOR, TYPE_ICON, ageColor, fCount, fPct, getAgePct, getDaysSince } from '../integrations-config';
import { canRevoke, revokeLabel } from '../mocks/integrations-register';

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
// The per-type detail. Every integration shares the header and the key
// age; only this part differs, which is why the list needs no extra
// columns and the module needs no extra pages.
// ----------------------------------------------------------------------

function TypeDetail({ item }) {
  const raw = item.raw || {};

  if (item.type === 'Gateway') {
    return (
      <Grid container spacing={2}>
        <Grid xs={6} sm={4}>
          <Fact label="Handles" value={raw.type} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Countries" value={raw.countries} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Settlement" value={`${raw.settlementDays} days`} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Fees" value={`${fPct(raw.feePct)} + $${raw.feeFlat}`} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="API key" value={`····${raw.apiKeyLast4}`} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Health" value={raw.healthy ? 'Healthy' : 'Degraded'} color={raw.healthy ? 'success.main' : 'warning.main'} />
        </Grid>
        <Grid xs={12}>
          <Fact label="Webhook URL" value={raw.webhookUrl} />
        </Grid>
      </Grid>
    );
  }

  if (item.type === 'Credential') {
    return (
      <Grid container spacing={2}>
        <Grid xs={6} sm={4}>
          <Fact label="Key" value={raw.keyRef} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Environment" value={raw.environment} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Rotation policy" value={`Every ${raw.rotationDays} days`} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Expires" value={raw.expiresAt ? fDisplayDateTime(raw.expiresAt) : 'No expiry'} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Last used" value={fDisplayDateTime(raw.lastUsedAt)} />
        </Grid>
      </Grid>
    );
  }

  if (item.type === 'Webhook') {
    const failed = (item.deliveries || []).filter((delivery) => delivery.status === 'Failed').length;

    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Direction" value={raw.direction} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Success rate" value={fPct(raw.successRatePct)} color={raw.successRatePct < 95 ? 'warning.main' : 'success.main'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Delivered 24h" value={fCount(raw.delivered24h)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Failed 24h" value={fCount(raw.failed24h)} color={raw.failed24h ? 'error.main' : undefined} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Awaiting replay" value={fCount(item.pendingIds?.length ?? 0)} />
          </Grid>
          <Grid xs={12}>
            <Fact label="Events" value={(raw.events || []).join(', ')} />
          </Grid>
        </Grid>

        {!!(item.deliveries || []).length && (
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Recent deliveries {failed > 0 ? `· ${failed} failed` : ''}
            </Typography>

            <Stack spacing={1}>
              {item.deliveries.slice(0, 5).map((delivery) => (
                <Stack key={delivery.id} direction="row" justifyContent="space-between" alignItems="center">
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2" noWrap sx={{ fontFamily: 'monospace' }}>
                      {delivery.event}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {delivery.reference} · {fDisplayDateTime(delivery.sentAt)}
                    </Typography>
                  </Box>

                  <Label variant="soft" color={delivery.status === 'Failed' ? 'error' : delivery.status === 'Pending' ? 'warning' : 'success'}>
                    {delivery.status}
                  </Label>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}
      </Stack>
    );
  }

  if (item.type === 'Rate Limit') {
    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Scope" value={raw.scope === 'endpoint' ? 'Per endpoint' : 'Per client'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Limit" value={`${fCount(raw.limit)} per ${raw.window}`} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Burst allowance" value={`+${raw.burst}`} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Throttled 24h" value={fCount(raw.throttled24h)} color={raw.throttled24h ? 'warning.main' : undefined} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Enforcing" value={raw.enabled ? 'Yes' : 'No'} />
          </Grid>
        </Grid>

        <Box>
          <Stack direction="row" justifyContent="space-between" sx={{ typography: 'caption', color: 'text.secondary', mb: 0.5 }}>
            <span>Peak usage</span>
            <span>{fPct(raw.usagePct)}</span>
          </Stack>
          <LinearProgress variant="determinate" value={raw.usagePct || 0} color={raw.usagePct >= 80 ? 'error' : 'success'} sx={{ height: 6, borderRadius: 1 }} />
        </Box>
      </Stack>
    );
  }

  if (item.type === 'API Client') {
    // Devices and software clients share the type but carry different fields
    if (item.provider === 'Device') {
      return (
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Kind" value={raw.kind} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="City" value={raw.city} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="App version" value={`v${raw.appVersion}`} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Fingerprint" value={raw.fingerprint} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Bound client" value={raw.clientId} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Registered" value={fDisplayDateTime(raw.registeredAt)} />
          </Grid>
        </Grid>
      );
    }

    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Client ID" value={raw.clientId} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Secret" value={`····${raw.secretLast4}`} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Kind" value={raw.type} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Requests 24h" value={fCount(raw.requests24h)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Devices" value={fCount(raw.devices)} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="IP allowlist" value={raw.ipAllowlist ?? 'Any'} />
          </Grid>
        </Grid>

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
            Scopes
          </Typography>

          <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
            {(raw.scopes || []).map((scope) => (
              <Label key={scope} variant="soft" color="default">
                {scope}
              </Label>
            ))}
          </Stack>
        </Box>
      </Stack>
    );
  }

  if (item.type === 'Encryption Key') {
    return (
      <Grid container spacing={2}>
        <Grid xs={6} sm={4}>
          <Fact label="Algorithm" value={raw.algorithm} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Provider" value={raw.provider} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Version" value={`v${raw.version}`} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Auto rotate" value={raw.autoRotate ? 'On' : 'Off'} color={raw.autoRotate ? 'success.main' : 'warning.main'} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Records protected" value={fCount(raw.recordsProtected)} />
        </Grid>
        <Grid xs={6} sm={4}>
          <Fact label="Rotation policy" value={`Every ${raw.rotationDays} days`} />
        </Grid>
      </Grid>
    );
  }

  return null;
}

// ----------------------------------------------------------------------

export function IntegrationDetailModal({ integration, open, onClose, onAction, onRevoke }) {
  if (!integration) return null;

  const agePct = getAgePct(integration.rotatedAt, integration.rotationDays);
  const age = getDaysSince(integration.rotatedAt);
  const actionMeta = integration.action ? ACTION_META[integration.action] : null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(integration.id);
    toast.success('Integration ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{integration.name}</Typography>

              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>

              <Label variant="soft" color={SEVERITY_COLOR[integration.severity] || 'default'}>
                {integration.status}
              </Label>
            </Stack>

            <Typography variant="body2" color="text.secondary">
              {integration.subtitle}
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
              <Label variant="soft" color={TYPE_COLOR[integration.type]} startIcon={<Iconify icon={TYPE_ICON[integration.type]} />}>
                {integration.type}
              </Label>
            </Box>
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Provider" value={integration.provider} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Owner" value={integration.owner} />
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          {agePct != null && (
            <>
              <Section title="Key age">
                <Stack direction="row" justifyContent="space-between" sx={{ typography: 'body2', mb: 0.5 }}>
                  <span>
                    {age} of {integration.rotationDays} days
                  </span>
                  <Box component="span" sx={{ color: agePct >= 100 ? 'error.main' : 'text.secondary' }}>
                    {agePct >= 100 ? 'Past its rotation policy' : `${100 - agePct}% of the window left`}
                  </Box>
                </Stack>

                <LinearProgress variant="determinate" value={agePct} color={ageColor(agePct)} sx={{ height: 8, borderRadius: 1 }} />
              </Section>

              <Divider />
            </>
          )}

          <Section title="Details">
            <TypeDetail item={integration} />
          </Section>

          <Divider />

          <Section title="Activity">
            <Typography variant="body2" color="text.secondary">
              {integration.lastActivityAt ? `Last seen ${fDisplayDateTime(integration.lastActivityAt)}` : 'No activity recorded'}
            </Typography>
          </Section>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ borderTop: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        {canRevoke(integration) && (
          <Button color="error" variant="soft" onClick={() => onRevoke(integration)}>
            {revokeLabel(integration)}
          </Button>
        )}

        <Box sx={{ flexGrow: 1 }} />

        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>

        {actionMeta && (
          <Button variant="contained" color={actionMeta.color} startIcon={<Iconify icon={actionMeta.icon} width={18} />} onClick={() => onAction(integration)}>
            {actionMeta.label}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

IntegrationDetailModal.propTypes = {
  integration: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
  onRevoke: PropTypes.func.isRequired,
};
