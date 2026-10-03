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

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { fDisplayDate } from 'src/utils/format-time';

import { CHANNEL_COLOR, STATUS_COLOR, TEMPLATE_PLACEHOLDER_REGEX } from '../notifications-config';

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

// Splits the body into plain-text / placeholder segments so
// `{{variables}}` render as highlighted chips instead of raw text.
function renderBodyWithPlaceholders(body) {
  const parts = body.split(TEMPLATE_PLACEHOLDER_REGEX);
  const matches = body.match(TEMPLATE_PLACEHOLDER_REGEX) || [];

  return parts.reduce((nodes, part, index) => {
    nodes.push(part);
    if (matches[index]) {
      nodes.push(
        <Box
          key={`${matches[index]}-${index}`}
          component="span"
          sx={{ px: 0.5, py: 0.125, mx: 0.25, borderRadius: 0.5, typography: 'caption', fontWeight: 600, bgcolor: 'primary.lighter', color: 'primary.darker' }}
        >
          {matches[index]}
        </Box>
      );
    }
    return nodes;
  }, []);
}

export function NotificationDetailModal({ template, open, onClose, onSendTest, onSendBroadcast, onToggleArchive, onEdit }) {
  if (!template) return null;

  const isActive = template.status === 'Active';
  const isArchived = template.status === 'Archived';

  const handleCopyId = () => {
    navigator.clipboard.writeText(template.id);
    toast.success('Template ID copied to clipboard');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">{template.id}</Typography>
              <Tooltip title="Copy ID">
                <IconButton size="small" onClick={handleCopyId}>
                  <Iconify icon="solar:copy-bold" width={16} />
                </IconButton>
              </Tooltip>
              <Label variant="filled" color={STATUS_COLOR[template.status] || 'default'}>
                {template.status}
              </Label>
              <Label variant="soft" color={CHANNEL_COLOR[template.channel] || 'default'}>
                {template.channel}
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {template.name} · {template.category}
            </Typography>
          </Stack>

          <IconButton onClick={onClose}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Last Sent
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {template.lastSentAt ? fDisplayDate(template.lastSentAt) : '—'}
            </Typography>
          </Grid>
          <Grid xs={6} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Updated
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {fDisplayDate(template.updatedAt)}
            </Typography>
          </Grid>
          <Grid xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Created By
            </Typography>
            <Typography variant="h6" sx={{ fontSize: 16 }}>
              {template.createdBy}
            </Typography>
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
          <Button size="small" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:pen-bold" />} onClick={onEdit}>
            Edit
          </Button>
          {/* <Button size="small" variant="outlined" color="info" startIcon={<Iconify icon="solar:plain-bold" />} onClick={onSendTest}>
            Send Test
          </Button> */}
          {isActive && (
            <Button size="small" variant="outlined" color="success" startIcon={<Iconify icon="solar:megaphone-bold" />} onClick={onSendBroadcast}>
              Send Broadcast
            </Button>
          )}
          <Button
            size="small"
            variant="outlined"
            color={isArchived ? 'inherit' : 'error'}
            startIcon={<Iconify icon={isArchived ? 'solar:refresh-bold' : 'solar:archive-bold'} />}
            onClick={onToggleArchive}
          >
            {isArchived ? 'Restore to Draft' : 'Archive'}
          </Button>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Stack spacing={3} sx={{ p: 3 }}>
          <SectionCard title="Notification Title">
            <Typography variant="body2">{template.title}</Typography>
          </SectionCard>

          <Divider />

          <SectionCard title="Body Preview">
            <Box sx={{ p: 2, borderRadius: 1, bgcolor: 'background.neutral', typography: 'body2', lineHeight: 1.8 }}>{renderBodyWithPlaceholders(template.body)}</Box>
          </SectionCard>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

NotificationDetailModal.propTypes = {
  template: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSendTest: PropTypes.func.isRequired,
  onSendBroadcast: PropTypes.func.isRequired,
  onToggleArchive: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
};
