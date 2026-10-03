import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { fDateTime, fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { ANOMALY_SEVERITY_COLOR, ANOMALY_STATUS_COLOR, ANOMALY_TYPE_ICON, fCount, isImpossibleTravel, TABLE_MAX_HEIGHT } from '../system-health-config';
import { getLoginAnomalies, resolveAnomaly } from '../mocks/mock-security';

const TABLE_HEAD = [
  { id: 'type', label: 'Signal', minWidth: 200 },
  { id: 'account', label: 'Account', minWidth: 220 },
  { id: 'journey', label: 'Where from → to', minWidth: 260 },
  { id: 'speed', label: 'Implied speed', align: 'right', minWidth: 150 },
  { id: 'device', label: 'Device', minWidth: 200 },
  { id: 'detected', label: 'Detected', minWidth: 130 },
  { id: 'status', label: 'Status', minWidth: 140 },
  { id: 'actions', label: '', align: 'right', minWidth: 200 },
];

export function LoginAnomaliesSection() {
  const [revision, setRevision] = useState(0);

  const anomalies = getLoginAnomalies();

  const open = useMemo(() => anomalies.filter((item) => item.status === 'Open').length, [anomalies]);

  const handleResolve = useCallback((anomalyId, status) => {
    resolveAnomaly(anomalyId, status);
    setRevision((value) => value + 1);
  }, []);

  return (
    <Grid container spacing={3} key={revision}>
      <Grid xs={12}>
        <Card>
          <CardHeader
            title="Login anomalies"
            subheader={
              open
                ? `${open} sign-in${open === 1 ? '' : 's'} still unexplained. Impossible travel means one account was used from two places faster than anyone could travel between them.`
                : 'Every flagged sign-in has been accounted for.'
            }
          />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1480 }}>
              <TableHeadCustom headLabel={TABLE_HEAD} />

              <TableBody>
                {anomalies.map((anomaly) => {
                  const impossible = isImpossibleTravel(anomaly);

                  return (
                    <TableRow key={anomaly.id} hover>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Box sx={{ display: 'inline-flex', color: `${ANOMALY_SEVERITY_COLOR[anomaly.severity]}.main` }}>
                            <Iconify icon={ANOMALY_TYPE_ICON[anomaly.type] ?? 'solar:shield-warning-bold'} width={20} />
                          </Box>

                          <Box>
                            <Typography variant="subtitle2">{anomaly.type}</Typography>
                            <Label variant="soft" color={ANOMALY_SEVERITY_COLOR[anomaly.severity]}>
                              {anomaly.severity}
                            </Label>
                          </Box>
                        </Stack>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2">{anomaly.account}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {anomaly.accountRole}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2">
                          {anomaly.fromCity} → {anomaly.toCity}
                        </Typography>
                        {anomaly.distanceKm > 0 && (
                          <Typography variant="caption" color="text.secondary">
                            {fCount(anomaly.distanceKm)} km in {anomaly.elapsedMinutes} min
                          </Typography>
                        )}
                      </TableCell>

                      <TableCell align="right">
                        {anomaly.impliedSpeedKph ? (
                          <Tooltip title={impossible ? 'Faster than any aircraft — this cannot be one person' : 'Within plausible travel'}>
                            <Typography variant="subtitle2" color={impossible ? 'error.main' : 'text.primary'}>
                              {fCount(anomaly.impliedSpeedKph)} km/h
                            </Typography>
                          </Tooltip>
                        ) : (
                          <Typography variant="body2" color="text.disabled">
                            —
                          </Typography>
                        )}
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2">{anomaly.device}</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                          {anomaly.ipAddress}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Tooltip title={fDateTime(anomaly.detectedAt)}>
                          <Typography variant="body2">{fToNow(anomaly.detectedAt)}</Typography>
                        </Tooltip>
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color={ANOMALY_STATUS_COLOR[anomaly.status]}>
                          {anomaly.status}
                        </Label>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                          {anomaly.action}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">
                        {anomaly.status === 'Open' ? (
                          <Stack direction="row" spacing={1} justifyContent="flex-end">
                            <Button size="small" variant="outlined" onClick={() => handleResolve(anomaly.id, 'Confirmed safe')}>
                              Mark Safe
                            </Button>

                            <Button size="small" color="error" variant="soft" onClick={() => handleResolve(anomaly.id, 'Contained')}>
                              Contain
                            </Button>
                          </Stack>
                        ) : (
                          <Typography variant="caption" color="text.disabled">
                            Reviewed
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}

                <TableNoData notFound={!anomalies.length} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}
