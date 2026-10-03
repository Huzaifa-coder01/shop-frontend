import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { fDisplayDateTime } from 'src/utils/format-time';

const STATUS_COLORS = {
  new: 'info',
  pending: 'warning',
  customer: 'default',
  resolved: 'success',
  escalated: 'error',
};

function InfoRow({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ py: 0.75 }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="subtitle2" sx={{ textAlign: 'right' }}>
        {value || '—'}
      </Typography>
    </Stack>
  );
}

function Section({ title, children }) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1.25 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

export function SupportDetailModal({ support, open, onClose }) {
  if (!support) return null;

  const statusColor = STATUS_COLORS[support.status] || 'default';
  const resolution = support.refundAmount
    ? `Refund $${support.refundAmount}`
    : support.satisfaction
      ? `Satisfaction ${support.satisfaction}/5`
      : support.internalNote || 'Awaiting update';

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
      <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2}>
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Typography variant="h6">{support.ticketId || support._id}</Typography>
              <Label variant="soft" color={statusColor}>
                {support.status || 'N/A'}
              </Label>
              <Label variant="soft" color={{ urgent: 'error', high: 'warning', medium: 'info', low: 'success' }[support.priority] || 'default'}>
                {support.priority || 'medium'} priority
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {support.subject || 'No subject'}
            </Typography>
          </Stack>

          <IconButton onClick={onClose} aria-label="Close support ticket details">
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              Customer
            </Typography>
            <Typography variant="subtitle1">{support.name}</Typography>
          </Grid>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              Assigned To
            </Typography>
            <Typography variant="subtitle1">{support.assignedTo || 'Unassigned'}</Typography>
          </Grid>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              SLA Due
            </Typography>
            <Typography variant="subtitle1">{support.slaDueAt ? fDisplayDateTime(support.slaDueAt) : 'N/A'}</Typography>
          </Grid>
          <Grid xs={6} sm={3}>
            <Typography variant="caption" color="text.secondary">
              Last Updated
            </Typography>
            <Typography variant="subtitle1">{support.updatedAt ? fDisplayDateTime(support.updatedAt) : 'N/A'}</Typography>
          </Grid>
        </Grid>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Scrollbar sx={{ maxHeight: '60vh' }}>
          <Stack spacing={3} sx={{ p: 3 }}>
            <Section title="Customer Message">
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {support.message || 'No message provided.'}
              </Typography>
            </Section>

            <Divider />

            <Section title="Ticket Details">
              <InfoRow label="Customer email" value={support.email} />
              <InfoRow label="Phone" value={support.phone} />
              <InfoRow label="Canned response" value={support.cannedResponse} />
              <InfoRow label="Created" value={support.createdAt ? fDisplayDateTime(support.createdAt) : null} />
            </Section>

            <Divider />

            <Section title="Resolution">
              <InfoRow label="Current resolution" value={resolution} />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>
                {support.internalNote || 'No internal note has been added.'}
              </Typography>
            </Section>

            <Divider />

            <Section title="Attachments">
              {support.attachments?.length ? (
                <Stack spacing={0.75}>
                  {support.attachments.map((attachment) => (
                    <Typography
                      key={attachment}
                      component="a"
                      href={attachment}
                      target="_blank"
                      rel="noreferrer"
                      variant="body2"
                      sx={{ color: 'primary.main', overflowWrap: 'anywhere' }}
                    >
                      {attachment}
                    </Typography>
                  ))}
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No attachments.
                </Typography>
              )}
            </Section>
          </Stack>
        </Scrollbar>
      </DialogContent>
    </Dialog>
  );
}

InfoRow.propTypes = { label: PropTypes.string.isRequired, value: PropTypes.node };
Section.propTypes = { title: PropTypes.string.isRequired, children: PropTypes.node.isRequired };
SupportDetailModal.propTypes = { support: PropTypes.object, open: PropTypes.bool.isRequired, onClose: PropTypes.func.isRequired };
