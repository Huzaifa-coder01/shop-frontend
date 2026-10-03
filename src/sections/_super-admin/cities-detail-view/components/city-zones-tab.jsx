import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { AppKpiCard } from 'src/sections/overview/app/app-kpi-card';
import { ZONE_STATUS_COLOR, ZONE_TYPE_MAP, getDriverCoverage, getZoneCounts, trend } from '../../cities-view/cities-config';
import { ZoneMap } from '../../cities-view/components/zone-map';

import { CityZoneDialog } from './city-zone-dialog';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'name', label: 'Zone', minWidth: 200 },
  { id: 'type', label: 'Type', minWidth: 150 },
  { id: 'status', label: 'Status' },
  { id: 'coverage', label: 'Driver coverage', minWidth: 180 },
  { id: 'notes', label: 'Notes', minWidth: 240 },
  { id: 'action', label: 'Actions', width: 140 },
];

// ----------------------------------------------------------------------

export function CityZonesTab({ city, canManage, onSaveZone, onToggleZone, onRemoveZone }) {
  const dialog = useBoolean();
  const [editingZone, setEditingZone] = useState(null);
  const [selectedZoneId, setSelectedZoneId] = useState(null);

  const zones = city.zones ?? [];
  const counts = getZoneCounts(city);
  const coverage = getDriverCoverage(city);

  const otherZones = useMemo(() => zones.filter((item) => item.id !== editingZone?.id), [zones, editingZone]);

  const openDialog = (item) => {
    setEditingZone(item);
    dialog.onTrue();
  };

  const uncovered = zones.filter((item) => item.type !== 'restricted' && (item.driverCoverage ?? 0) < 50);

  return (
    <>
      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Operating zones', total: counts.operating, icon: 'solar:map-point-bold', color: 'success' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Service areas', total: counts.service, icon: 'solar:bus-bold', color: 'info' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard item={{ title: 'Restricted areas', total: counts.restricted, icon: 'solar:forbidden-circle-bold', color: 'error' }} />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppKpiCard
            item={{
              title: 'Driver coverage',
              percent: trend(coverage, city.previousCoverage),
              total: coverage,
              format: 'percent',
              icon: 'solar:streets-map-point-bold',
              color: 'warning',
            }}
          />
        </Grid>

        <Grid xs={12}>
          <Card>
            <CardHeader
              title="Geo-fenced zones"
              subheader="Operating fences, driver service areas and restricted areas"
              action={
                canManage && (
                  <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={() => openDialog(null)}>
                    Add Zone
                  </Button>
                )
              }
            />

            <Box sx={{ p: 3 }}>
              {uncovered.length > 0 && (
                <Alert severity="warning" sx={{ mb: 2.5 }}>
                  {uncovered.length} zone{uncovered.length === 1 ? ' has' : 's have'} driver coverage below 50% — riders there may wait a long time.
                </Alert>
              )}

              <ZoneMap zones={zones} selectedZoneId={selectedZoneId} onSelectZone={setSelectedZoneId} height={420} />
            </Box>

            <Scrollbar>
              <Table sx={{ minWidth: 1000 }}>
                <TableHeadCustom headLabel={TABLE_HEAD} rowCount={zones.length} />

                <TableBody>
                  {zones.map((item) => {
                    const type = ZONE_TYPE_MAP[item.type];
                    const isRestricted = item.type === 'restricted';

                    const actions = [
                      { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit zone', onClick: () => openDialog(item) },
                      {
                        key: 'toggle',
                        icon: item.status === 'Paused' ? 'solar:play-circle-bold' : 'solar:pause-circle-bold',
                        tooltip: item.status === 'Paused' ? 'Activate zone' : 'Pause zone',
                        color: item.status === 'Paused' ? 'success' : 'warning',
                        onClick: () => onToggleZone(item),
                      },
                      { key: 'remove', icon: 'solar:trash-bin-trash-bold', tooltip: 'Remove zone', color: 'error', onClick: () => onRemoveZone(item) },
                    ];

                    return (
                      <TableRow key={item.id} hover selected={item.id === selectedZoneId} onClick={() => setSelectedZoneId(item.id)} sx={{ cursor: 'pointer' }}>
                        <TableCell sx={{ typography: 'subtitle2' }}>{item.name}</TableCell>

                        <TableCell>
                          <Label variant="soft" color={type?.color || 'default'} startIcon={<Iconify icon={type?.icon} />}>
                            {type?.short || item.type}
                          </Label>
                        </TableCell>

                        <TableCell>
                          <Label variant="soft" color={ZONE_STATUS_COLOR[item.status] || 'default'}>
                            {item.status}
                          </Label>
                        </TableCell>

                        <TableCell>
                          {isRestricted ? (
                            <Box sx={{ typography: 'body2', color: 'text.disabled' }}>Not applicable</Box>
                          ) : (
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <LinearProgress
                                variant="determinate"
                                value={item.driverCoverage ?? 0}
                                color={(item.driverCoverage ?? 0) < 50 ? 'warning' : 'info'}
                                sx={{ height: 6, borderRadius: 1, width: 110 }}
                              />
                              <Box sx={{ typography: 'body2' }}>{item.driverCoverage ?? 0}%</Box>
                            </Stack>
                          )}
                        </TableCell>

                        <TableCell sx={{ typography: 'body2', color: 'text.secondary' }}>{item.notes || '—'}</TableCell>

                        <TableCell onClick={(event) => event.stopPropagation()}>
                          {canManage ? <GenericTableRowActions actions={actions} /> : <Box sx={{ typography: 'caption', color: 'text.disabled' }}>Read only</Box>}
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  <TableNoData notFound={zones.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>

      <CityZoneDialog open={dialog.value} currentZone={editingZone} otherZones={otherZones} onClose={dialog.onFalse} onSave={onSaveZone} />
    </>
  );
}

CityZonesTab.propTypes = {
  city: PropTypes.object.isRequired,
  canManage: PropTypes.bool,
  onSaveZone: PropTypes.func.isRequired,
  onToggleZone: PropTypes.func.isRequired,
  onRemoveZone: PropTypes.func.isRequired,
};
