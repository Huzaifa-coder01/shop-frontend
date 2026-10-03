import { useCallback, useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Checkbox from '@mui/material/Checkbox';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';
import { fDateTime, fToNow } from 'src/utils/format-time';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { MAINTENANCE_STATUS_COLOR, NOTICE_CHANNELS, fDuration, getMaintenanceStatus, TABLE_MAX_HEIGHT } from '../system-health-config';
import { cancelMaintenanceWindow, getMaintenanceWindows, saveMaintenanceWindow, sendMaintenanceNotice } from '../mocks/mock-system-health';

const TABLE_HEAD = [
  { id: 'title', label: 'Window', minWidth: 260 },
  { id: 'scope', label: 'Scope', minWidth: 200 },
  { id: 'impact', label: 'Impact', minWidth: 120 },
  { id: 'starts', label: 'Starts', minWidth: 180 },
  { id: 'duration', label: 'Duration', align: 'right', minWidth: 110 },
  { id: 'status', label: 'Status', minWidth: 130 },
  { id: 'notice', label: 'User notice', minWidth: 220 },
  { id: 'actions', label: '', align: 'right', minWidth: 190 },
];

const IMPACT_COLOR = { None: 'success', Degraded: 'warning', Partial: 'warning', Full: 'error' };

const IMPACT_OPTIONS = [
  { value: 'None', label: 'No user-visible impact' },
  { value: 'Degraded', label: 'Degraded — slower or stale' },
  { value: 'Partial', label: 'Partial — some features unavailable' },
  { value: 'Full', label: 'Full — service unavailable' },
];

const toInputValue = (iso) => {
  const date = new Date(iso);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

const emptyWindow = () => ({
  title: '',
  scope: '',
  impact: 'Degraded',
  description: '',
  startsAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  endsAt: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
  noticeChannels: ['in_app', 'status_page'],
  createdBy: 'Super Admin',
});

const durationSec = (window) => (new Date(window.endsAt).getTime() - new Date(window.startsAt).getTime()) / 1000;

function MaintenanceDialog({ open, window: editing, onClose, onSave }) {
  const [draft, setDraft] = useState(editing ?? emptyWindow());

  const setField = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

  const toggleChannel = (channel) =>
    setDraft((current) => ({
      ...current,
      noticeChannels: current.noticeChannels.includes(channel) ? current.noticeChannels.filter((item) => item !== channel) : [...current.noticeChannels, channel],
    }));

  const endsAfterStart = new Date(draft.endsAt).getTime() > new Date(draft.startsAt).getTime();
  const isValid = draft.title.trim() && draft.scope.trim() && endsAfterStart;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{editing?.id ? 'Edit maintenance Window' : 'Schedule Maintenance'}</DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField fullWidth label="Title" value={draft.title} onChange={(event) => setField('title', event.target.value)} />

          <TextField fullWidth label="Scope" placeholder="Payments Service, PostgreSQL" value={draft.scope} onChange={(event) => setField('scope', event.target.value)} />

          <TextField select fullWidth label="Impact" value={draft.impact} onChange={(event) => setField('impact', event.target.value)}>
            {IMPACT_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <Stack direction="row" spacing={2}>
            <TextField
              fullWidth
              type="datetime-local"
              label="Starts"
              InputLabelProps={{ shrink: true }}
              value={toInputValue(draft.startsAt)}
              onChange={(event) => setField('startsAt', new Date(event.target.value).toISOString())}
            />

            <TextField
              fullWidth
              type="datetime-local"
              label="Ends"
              InputLabelProps={{ shrink: true }}
              error={!endsAfterStart}
              helperText={!endsAfterStart ? 'Must be after the start' : ' '}
              value={toInputValue(draft.endsAt)}
              onChange={(event) => setField('endsAt', new Date(event.target.value).toISOString())}
            />
          </Stack>

          <TextField fullWidth multiline rows={2} label="What users will see" value={draft.description} onChange={(event) => setField('description', event.target.value)} />

          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Notify through
            </Typography>

            <Stack direction="row" flexWrap="wrap">
              {NOTICE_CHANNELS.map((channel) => (
                <FormControlLabel
                  key={channel.value}
                  control={<Checkbox checked={draft.noticeChannels.includes(channel.value)} onChange={() => toggleChannel(channel.value)} />}
                  label={channel.label}
                />
              ))}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" disabled={!isValid} onClick={() => onSave(draft)}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export function MaintenanceSection() {
  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  const [editing, setEditing] = useState(null);
  const [target, setTarget] = useState(null);
  const dialog = useBoolean();
  const cancelConfirm = useBoolean();

  const windows = getMaintenanceWindows();

  const summary = useMemo(() => {
    const statuses = windows.map((window) => getMaintenanceStatus(window));

    return {
      scheduled: statuses.filter((status) => status === 'Scheduled').length,
      inProgress: statuses.filter((status) => status === 'In progress').length,
      unannounced: windows.filter((window) => getMaintenanceStatus(window) === 'Scheduled' && !window.noticeSentAt).length,
      completed: statuses.filter((status) => status === 'Completed').length,
    };
  }, [windows]);

  const ordered = useMemo(() => [...windows].sort((a, b) => new Date(b.startsAt) - new Date(a.startsAt)), [windows]);

  const active = windows.find((window) => getMaintenanceStatus(window) === 'In progress');

  const handleSave = useCallback(
    (window) => {
      saveMaintenanceWindow(window);
      dialog.onFalse();
      setEditing(null);
      refresh();
    },
    [dialog, refresh]
  );

  const handleCancel = useCallback(() => {
    if (target) cancelMaintenanceWindow(target.id);
    cancelConfirm.onFalse();
    setTarget(null);
    refresh();
  }, [target, cancelConfirm, refresh]);

  const handleSendNotice = useCallback(
    (windowId) => {
      sendMaintenanceNotice(windowId);
      refresh();
    },
    [refresh]
  );

  const openEditor = (window) => {
    setEditing(window);
    dialog.onTrue();
  };

  return (
    <>
      <Grid container spacing={3} key={revision}>
        {active && (
          <Grid xs={12}>
            <Alert severity="warning" icon={<Iconify icon="solar:settings-bold" />}>
              <strong>{active.title}</strong> is running now — {active.description} Ends {fToNow(active.endsAt)}.
            </Alert>
          </Grid>
        )}

        {summary.unannounced > 0 && (
          <Grid xs={12}>
            <Alert severity="error" icon={<Iconify icon="solar:bell-off-bold" />}>
              {summary.unannounced} scheduled window{summary.unannounced === 1 ? ' has' : 's have'} not been announced to users yet.
            </Alert>
          </Grid>
        )}

        <Grid xs={12}>
          <Card>
            <CardHeader
              title="Maintenance windows"
              subheader="Users are told through the channels selected on each window"
              action={
                <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" width={18} />} onClick={() => openEditor(null)}>
                  Schedule Maintenance
                </Button>
              }
            />

            <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
              <Table stickyHeader size="small" sx={{ minWidth: 1380 }}>
                <TableHeadCustom headLabel={TABLE_HEAD} />

                <TableBody>
                  {ordered.map((window) => {
                    const status = getMaintenanceStatus(window);
                    const upcoming = status === 'Scheduled';

                    return (
                      <TableRow key={window.id} hover>
                        <TableCell>
                          <Typography variant="subtitle2">{window.title}</Typography>

                          <Typography variant="caption" color="text.secondary">
                            {window.description}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {window.scope}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Label variant="soft" color={IMPACT_COLOR[window.impact]}>
                            {window.impact}
                          </Label>
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2">{fDateTime(window.startsAt)}</Typography>

                          <Typography variant="caption" color="text.secondary">
                            {upcoming ? `in ${fToNow(window.startsAt)}` : fToNow(window.startsAt)}
                          </Typography>
                        </TableCell>

                        <TableCell align="right">{fDuration(durationSec(window))}</TableCell>

                        <TableCell>
                          <Label variant="soft" color={MAINTENANCE_STATUS_COLOR[status]}>
                            {status}
                          </Label>
                        </TableCell>

                        <TableCell>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap sx={{ mb: 0.5 }}>
                            {window.noticeChannels.map((channel) => (
                              <Label key={channel} variant="soft" color="default">
                                {NOTICE_CHANNELS.find((item) => item.value === channel)?.label ?? channel}
                              </Label>
                            ))}
                          </Stack>

                          <Typography variant="caption" color={window.noticeSentAt ? 'success.main' : 'error.main'}>
                            {window.noticeSentAt ? `Sent ${fToNow(window.noticeSentAt)}` : 'Not sent'}
                          </Typography>
                        </TableCell>

                        <TableCell align="right">
                          <Stack direction="row" spacing={1} justifyContent="flex-end">
                            <Tooltip title={window.noticeSentAt ? 'Notice already sent' : 'Announce this window to users'}>
                              <span>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  disabled={!!window.noticeSentAt || status === 'Completed' || status === 'Cancelled'}
                                  onClick={() => handleSendNotice(window.id)}
                                >
                                  Notify
                                </Button>
                              </span>
                            </Tooltip>

                            <Button size="small" variant="outlined" disabled={status === 'Completed'} onClick={() => openEditor(window)}>
                              Edit
                            </Button>

                            <Tooltip title={status === 'Scheduled' ? 'Cancel this window' : 'Only a scheduled window can be cancelled'}>
                              <span>
                                <Button
                                  size="small"
                                  color="error"
                                  variant="soft"
                                  disabled={status !== 'Scheduled'}
                                  onClick={() => {
                                    setTarget(window);
                                    cancelConfirm.onTrue();
                                  }}
                                >
                                  Cancel
                                </Button>
                              </span>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  <TableNoData notFound={!ordered.length} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>

      {dialog.value && (
        <MaintenanceDialog
          open={dialog.value}
          window={editing}
          onClose={() => {
            dialog.onFalse();
            setEditing(null);
          }}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={cancelConfirm.value}
        onClose={cancelConfirm.onFalse}
        title="Cancel maintenance"
        content={
          <Box>
            Cancel <strong>{target?.title}</strong>? Anyone already notified should be told it is no longer happening.
          </Box>
        }
        action={
          <Button variant="contained" color="error" onClick={handleCancel}>
            Cancel window
          </Button>
        }
      />
    </>
  );
}
