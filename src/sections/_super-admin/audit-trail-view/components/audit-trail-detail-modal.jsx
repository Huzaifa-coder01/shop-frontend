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
import { fDisplayDateTime } from 'src/utils/format-time';

import { ROLE_COLOR } from '../audit-trail-config';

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

// ----------------------------------------------------------------------
// Read-only — an audit log entry is immutable per the SRS glossary, so
// unlike the other modules' detail modals, this one has no action buttons.
// ----------------------------------------------------------------------

export function AuditTrailDetailModal({ log, open, onClose }) {
  if (!log) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(log.id);
    toast.success('Log ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{log.id}</Typography>
              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>
              <Label variant="soft" color={ROLE_COLOR[log.actorRole] || 'default'}>
                {log.actorRole}
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {log.actionType} · {fDisplayDateTime(log.timestamp)}
            </Typography>
          </Stack>

          <IconButton onClick={onClose}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Actor
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {log.actor}
            </Typography>
          </Grid>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Target
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {log.targetType}
            </Typography>
          </Grid>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              IP Address
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {log.ipAddress}
            </Typography>
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          <SectionCard title="Target Record">
            <Typography variant="body2" color="text.secondary">
              {log.targetLabel}{' '}
              <Box component="span" sx={{ color: 'text.disabled' }}>
                ({log.targetId})
              </Box>
            </Typography>
          </SectionCard>

          <Divider />

          <SectionCard title="What happened">
            <Typography variant="body2" color="text.secondary">
              {log.details}
            </Typography>
          </SectionCard>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

AuditTrailDetailModal.propTypes = {
  log: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
