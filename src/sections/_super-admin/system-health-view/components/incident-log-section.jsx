import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';
import { fDateTime, fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { INCIDENT_SEVERITY_COLOR, INCIDENT_STATUS_COLOR, fDuration, isIncidentOpen, TABLE_MAX_HEIGHT } from '../system-health-config';
import { getIncidents, resolveIncident } from '../mocks/mock-security';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'expand', label: '', width: 56 },
  { id: 'severity', label: 'Severity', minWidth: 100 },
  { id: 'title', label: 'Incident', minWidth: 320 },
  { id: 'service', label: 'Service', minWidth: 200 },
  { id: 'started', label: 'Started', minWidth: 130 },
  { id: 'duration', label: 'Duration', align: 'right', minWidth: 110 },
  { id: 'commander', label: 'Commander', minWidth: 150 },
  { id: 'status', label: 'Status', minWidth: 130 },
  { id: 'actions', label: '', align: 'right', minWidth: 120 },
];

// ----------------------------------------------------------------------

function IncidentRow({ incident, onResolve }) {
  const expanded = useBoolean();
  const open = isIncidentOpen(incident);

  return (
    <>
      <TableRow hover>
        <TableCell>
          <IconButton size="small" onClick={expanded.onToggle}>
            <Iconify icon={expanded.value ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'} width={18} />
          </IconButton>
        </TableCell>

        <TableCell>
          <Label variant="soft" color={INCIDENT_SEVERITY_COLOR[incident.severity]}>
            {incident.severity}
          </Label>
        </TableCell>

        <TableCell>
          <Typography variant="subtitle2">{incident.title}</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
            {incident.id}
          </Typography>
        </TableCell>

        <TableCell>{incident.service}</TableCell>

        <TableCell>
          <Tooltip title={fDateTime(incident.startedAt)}>
            <Typography variant="body2">{fToNow(incident.startedAt)}</Typography>
          </Tooltip>
        </TableCell>

        <TableCell align="right">
          {incident.durationMinutes != null ? (
            fDuration(incident.durationMinutes)
          ) : (
            <Typography variant="body2" color="warning.main">
              ongoing
            </Typography>
          )}
        </TableCell>

        <TableCell>{incident.commander}</TableCell>

        <TableCell>
          <Label variant="soft" color={INCIDENT_STATUS_COLOR[incident.status]}>
            {incident.status}
          </Label>
        </TableCell>

        <TableCell align="right">
          {open ? (
            <Button size="small" color="success" variant="soft" onClick={() => onResolve(incident.id)}>
              Resolve
            </Button>
          ) : (
            <Typography variant="caption" color="text.disabled">
              Closed
            </Typography>
          )}
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell sx={{ py: 0, border: 'none' }} colSpan={TABLE_HEAD.length}>
          <Collapse in={expanded.value} unmountOnExit>
            <Box sx={{ p: 2, my: 1, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Impact
                  </Typography>
                  <Typography variant="body2">{incident.impact}</Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Resolution notes
                  </Typography>
                  <Typography variant="body2" color={incident.resolution ? 'text.primary' : 'text.disabled'}>
                    {incident.resolution ?? 'Not written yet — the incident is still open.'}
                  </Typography>
                </Box>

                {incident.resolvedAt && (
                  <Typography variant="caption" color="text.secondary">
                    Resolved {fDateTime(incident.resolvedAt)} · {incident.commander}
                  </Typography>
                )}
              </Stack>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

// ----------------------------------------------------------------------

export function IncidentLogSection() {
  const [revision, setRevision] = useState(0);

  const incidents = getIncidents();

  const summary = useMemo(() => {
    const open = incidents.filter(isIncidentOpen);
    const resolved = incidents.filter((incident) => !isIncidentOpen(incident));
    const meanMinutes = resolved.length ? resolved.reduce((sum, incident) => sum + (incident.durationMinutes ?? 0), 0) / resolved.length : null;

    return { open: open.length, meanMinutes };
  }, [incidents]);

  const handleResolve = useCallback((incidentId) => {
    resolveIncident(incidentId, 'Resolved from the System Health dashboard.');
    setRevision((value) => value + 1);
  }, []);

  return (
    <Grid container spacing={3} key={revision}>
      <Grid xs={12}>
        <Card>
          <CardHeader
            title="Incident log"
            subheader={`${summary.open} open · mean time to resolve ${summary.meanMinutes ? fDuration(summary.meanMinutes) : '—'}. Expand a row for impact and resolution notes.`}
          />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1380 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {incidents.map((incident) => (
                  <IncidentRow key={incident.id} incident={incident} onResolve={handleResolve} />
                ))}

                <TableNoData notFound={!incidents.length} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}
