import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { ACTION_META, SEVERITY_COLOR, TYPE_COLOR, TYPE_ICON, fPct, rolloutColor } from '../feature-flags-config';
import { canStage } from '../mocks/settings-register';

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

function BulletList({ items }) {
  return (
    <Stack spacing={1}>
      {(items || []).map((entry) => (
        <Stack key={entry} direction="row" spacing={1} alignItems="flex-start">
          <Box sx={{ mt: 0.75, width: 4, height: 4, borderRadius: '50%', bgcolor: 'text.disabled', flexShrink: 0 }} />
          <Typography variant="body2" color="text.secondary">
            {entry}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

// ----------------------------------------------------------------------
// The per-type detail. Every setting shares the header; only this part
// differs, which is why the list needs no extra columns.
// ----------------------------------------------------------------------

function TypeDetail({ item }) {
  const raw = item.raw || {};
  const detail = raw.detail || {};

  if (item.type === 'Feature Flag') {
    if (item.isKillSwitch) {
      return (
        <Grid container spacing={2}>
          <Grid xs={12}>
            <Fact label="What it stops" value={detail.guards} />
          </Grid>
          <Grid xs={12}>
            <Fact label="Impact when engaged" value={detail.impact} color={item.severity === 'critical' ? 'error.main' : undefined} />
          </Grid>
          <Grid xs={6}>
            <Fact label="Last used" value={detail.lastUsed ? fDisplayDateTime(detail.lastUsed) : 'Never'} />
          </Grid>
          <Grid xs={6}>
            <Fact label="Owner" value={item.owner} />
          </Grid>
        </Grid>
      );
    }

    return (
      <Grid container spacing={2}>
        <Grid xs={6}>
          <Fact label="Owner" value={item.owner} />
        </Grid>
        <Grid xs={6}>
          <Fact label="Live since" value={detail.since ? fDisplayDate(detail.since) : 'Not released'} />
        </Grid>
        <Grid xs={12}>
          <Fact label="Depends on" value={detail.dependsOn} />
        </Grid>
      </Grid>
    );
  }

  if (item.type === 'Branding') {
    if (detail.colors) {
      return (
        <Stack spacing={2}>
          {detail.colors.map((color) => (
            <Stack key={color.label} direction="row" spacing={1.5} alignItems="center">
              <Box sx={{ width: 28, height: 28, borderRadius: 1, bgcolor: color.hex, border: (theme) => `1px solid ${theme.vars.palette.divider}` }} />
              <Box>
                <Typography variant="body2">{color.label}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                  {color.hex}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      );
    }

    if (detail.assets) return <BulletList items={detail.assets} />;

    return (
      <Grid container spacing={2}>
        {Object.entries(detail).map(([key, value]) => (
          <Grid key={key} xs={6}>
            <Fact label={key.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase())} value={String(value)} />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (item.type === 'Localization') {
    const list = detail.currencies || detail.languages;

    return (
      <Stack spacing={2}>
        {list && <BulletList items={list} />}

        <Grid container spacing={2}>
          {Object.entries(detail)
            .filter(([key]) => key !== 'currencies' && key !== 'languages')
            .map(([key, value]) => (
              <Grid key={key} xs={6} sm={4}>
                <Fact label={key.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase())} value={String(value)} />
              </Grid>
            ))}
        </Grid>
      </Stack>
    );
  }

  if (item.type === 'Legal') {
    return (
      <Stack spacing={2.5}>
        <Grid container spacing={2}>
          <Grid xs={6} sm={4}>
            <Fact label="Version" value={item.version} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Effective from" value={detail.effectiveFrom ? fDisplayDate(detail.effectiveFrom) : 'Not published'} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Acceptance required" value={detail.acceptanceRequired ? 'Yes' : 'No'} />
          </Grid>
        </Grid>

        {detail.policies && (
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Policies in the library
            </Typography>
            <BulletList items={detail.policies} />
          </Box>
        )}

        {!!detail.history?.length && (
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Version history
            </Typography>

            <Stack spacing={1.5}>
              {detail.history.map((entry) => (
                <Stack key={`${entry.version}-${entry.changedAt}`} direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2">{entry.note}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {fDisplayDate(entry.changedAt)} · {entry.changedBy}
                    </Typography>
                  </Box>

                  <Label variant="soft" color={entry.version === item.version ? 'success' : 'default'}>
                    {entry.version}
                  </Label>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}
      </Stack>
    );
  }

  if (item.type === 'Platform') {
    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          {Object.entries(detail)
            .filter(([key]) => key !== 'message')
            .map(([key, value]) => (
              <Grid key={key} xs={6} sm={4}>
                <Fact
                  label={key.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase())}
                  value={typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value)}
                  color={key === 'forceUpdate' && value ? 'warning.main' : undefined}
                />
              </Grid>
            ))}
        </Grid>

        {detail.message && (
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              Message shown to users
            </Typography>

            <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
              <Typography variant="body2">{detail.message}</Typography>
            </Box>
          </Box>
        )}
      </Stack>
    );
  }

  if (item.type === 'Standards') {
    if (detail.weights) {
      return (
        <Stack spacing={2}>
          {detail.weights.map((weight) => (
            <Box key={weight.label}>
              <Stack direction="row" justifyContent="space-between" sx={{ typography: 'body2', mb: 0.5 }}>
                <span>{weight.label}</span>
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  {weight.value}
                </Box>
              </Stack>
              <LinearProgress variant="determinate" value={weight.value} sx={{ height: 6, borderRadius: 1 }} />
            </Box>
          ))}

          {detail.note && (
            <Typography variant="caption" color="text.secondary">
              {detail.note}
            </Typography>
          )}
        </Stack>
      );
    }

    if (detail.roles) {
      return (
        <Stack spacing={2.5}>
          {detail.roles.map((entry) => (
            <Box key={entry.role}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                {entry.role}
              </Typography>
              <BulletList items={entry.requirements} />
            </Box>
          ))}
        </Stack>
      );
    }

    if (detail.rules) {
      return (
        <Stack spacing={2}>
          <BulletList items={detail.rules} />

          <Grid container spacing={2}>
            <Grid xs={6}>
              <Fact label="Grace period" value={`${detail.graceDays} days`} />
            </Grid>
            <Grid xs={6}>
              <Fact label="Blocks activity" value={detail.blocking ? 'Yes' : 'No'} color={detail.blocking ? 'warning.main' : undefined} />
            </Grid>
          </Grid>
        </Stack>
      );
    }

    return (
      <Grid container spacing={2}>
        {Object.entries(detail).map(([key, value]) => (
          <Grid key={key} xs={12} sm={6}>
            <Fact label={key.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase())} value={String(value)} />
          </Grid>
        ))}
      </Grid>
    );
  }

  return null;
}

// ----------------------------------------------------------------------

export function FeatureFlagDetailModal({ setting, open, onClose, onAction, onRollout }) {
  const [rollout, setRolloutValue] = useState(setting?.rollout ?? 0);

  // Re-seed the slider whenever a different row is opened
  useEffect(() => {
    setRolloutValue(setting?.rollout ?? 0);
  }, [setting?.id, setting?.rollout]);

  if (!setting) return null;

  const actionMeta = setting.action ? ACTION_META[setting.action] : null;
  const showSlider = canStage(setting);
  const rolloutChanged = showSlider && rollout !== setting.rollout;

  const handleCopyId = () => {
    navigator.clipboard.writeText(setting.id);
    toast.success('Setting ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{setting.name}</Typography>

              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>

              <Label variant="soft" color={SEVERITY_COLOR[setting.severity] || 'default'}>
                {setting.status}
              </Label>
            </Stack>

            <Typography variant="body2" color="text.secondary">
              {setting.subtitle}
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
              <Label variant="soft" color={TYPE_COLOR[setting.type]} startIcon={<Iconify icon={TYPE_ICON[setting.type]} />}>
                {setting.type}
              </Label>
            </Box>
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Scope" value={setting.scope} />
          </Grid>
          <Grid xs={6} sm={4}>
            <Fact label="Current value" value={setting.value} />
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          {showSlider && (
            <>
              <Section title="Staged rollout">
                <Stack direction="row" justifyContent="space-between" sx={{ typography: 'body2', mb: 1 }}>
                  <span>Share of users who see this</span>
                  <Box component="span" sx={{ color: 'text.secondary' }}>
                    {fPct(rollout)}
                  </Box>
                </Stack>

                <Slider
                  value={rollout}
                  onChange={(event, value) => setRolloutValue(value)}
                  step={5}
                  marks
                  min={0}
                  max={100}
                  valueLabelDisplay="auto"
                  color={rolloutColor(rollout) === 'inherit' ? 'primary' : rolloutColor(rollout)}
                />

                {rolloutChanged && (
                  <Button size="small" variant="contained" sx={{ mt: 1 }} onClick={() => onRollout(setting, rollout)}>
                    Apply {fPct(rollout)}
                  </Button>
                )}
              </Section>

              <Divider />
            </>
          )}

          <Section title="Details">
            <TypeDetail item={setting} />
          </Section>

          <Divider />

          <Section title="Last change">
            <Typography variant="body2" color="text.secondary">
              {fDisplayDateTime(setting.updatedAt)} by {setting.updatedBy}
            </Typography>
          </Section>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ borderTop: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Box sx={{ flexGrow: 1 }} />

        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>

        {actionMeta && (
          <Button variant="contained" color={actionMeta.color} startIcon={<Iconify icon={actionMeta.icon} width={18} />} onClick={() => onAction(setting)}>
            {actionMeta.label}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

FeatureFlagDetailModal.propTypes = {
  setting: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
  onRollout: PropTypes.func.isRequired,
};
