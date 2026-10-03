import { useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Checkbox from '@mui/material/Checkbox';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';
import { fToNow } from 'src/utils/format-time';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableSelectedAction, useTable } from 'src/components/table';

import { CACHE_HIT_RATE_FLOOR, fCount, fDuration, fPct, getMemoryPct, TABLE_MAX_HEIGHT } from '../system-health-config';
import { CACHE_STORES, getCacheNamespaces, purgeNamespace, purgeNamespaces } from '../mocks/mock-system-health';

const TABLE_HEAD = [
  { id: 'key', label: 'Namespace', minWidth: 220 },
  { id: 'store', label: 'Store', minWidth: 180 },
  { id: 'keys', label: 'Keys', align: 'right', minWidth: 110 },
  { id: 'size', label: 'Size', align: 'right', minWidth: 110 },
  { id: 'ttl', label: 'TTL', align: 'right', minWidth: 100 },
  { id: 'hitRate', label: 'Hit rate', align: 'right', minWidth: 110 },
  { id: 'purged', label: 'Last purge', minWidth: 180 },
  { id: 'actions', label: '', align: 'right', minWidth: 110 },
];

export function CacheSection() {
  const table = useTable({ defaultRowsPerPage: 25, defaultDense: true });

  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  const purgeConfirm = useBoolean();

  const namespaces = getCacheNamespaces();

  const cold = useMemo(() => namespaces.filter((namespace) => namespace.hitRatePct < CACHE_HIT_RATE_FLOOR).length, [namespaces]);

  const handlePurge = useCallback(
    (namespaceId) => {
      purgeNamespace(namespaceId);
      refresh();
    },
    [refresh]
  );

  const handlePurgeSelected = useCallback(() => {
    purgeNamespaces(table.selected);
    table.onSelectAllRows(false, []);
    purgeConfirm.onFalse();
    refresh();
  }, [table, purgeConfirm, refresh]);

  return (
    <>
      <Grid container spacing={3} key={revision}>
        {CACHE_STORES.map((store) => {
          const memoryPct = getMemoryPct(store);
          const isCold = store.hitRatePct < CACHE_HIT_RATE_FLOOR;

          return (
            <Grid key={store.id} xs={12} sm={6} md={3}>
              <Card sx={{ p: 2.5, height: '100%' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2" noWrap>
                      {store.name}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      {fCount(store.keys)} keys · {store.region}
                    </Typography>
                  </Box>

                  <Label variant="soft" color={isCold ? 'warning' : 'success'}>
                    {fPct(store.hitRatePct)}
                  </Label>
                </Stack>

                {store.memoryLimitMb > 0 ? (
                  <Box sx={{ mt: 2 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ typography: 'caption', color: 'text.secondary', mb: 0.5 }}>
                      <span>Memory</span>
                      <span>
                        {(store.memoryUsedMb / 1024).toFixed(1)} / {(store.memoryLimitMb / 1024).toFixed(0)} GB
                      </span>
                    </Stack>

                    <LinearProgress variant="determinate" value={memoryPct} color={memoryPct >= 85 ? 'warning' : 'success'} sx={{ height: 6, borderRadius: 1 }} />
                  </Box>
                ) : (
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                    Edge cache — no memory ceiling
                  </Typography>
                )}

                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
                  {fCount(store.evictions24h)} evictions in 24h
                </Typography>
              </Card>
            </Grid>
          );
        })}

        <Grid xs={12}>
          <Card>
            <CardHeader
              title="Cache namespaces"
              subheader={`Invalidate one namespace, or select several and purge them together. ${cold} below the ${CACHE_HIT_RATE_FLOOR}% hit-rate floor.`}
            />

            <Box sx={{ position: 'relative', mt: 1 }}>
              <TableSelectedAction
                dense={table.dense}
                numSelected={table.selected.length}
                rowCount={namespaces.length}
                onSelectAllRows={(checked) =>
                  table.onSelectAllRows(
                    checked,
                    namespaces.map((namespace) => namespace.id)
                  )
                }
                action={
                  <Button color="error" variant="soft" startIcon={<Iconify icon="solar:trash-bin-trash-bold" width={18} />} onClick={purgeConfirm.onTrue}>
                    Purge {table.selected.length}
                  </Button>
                }
              />

              <TableContainer>
                <Scrollbar sx={{ maxHeight: TABLE_MAX_HEIGHT }}>
                  <Table stickyHeader size="small" sx={{ minWidth: 1180 }}>
                    <TableHeadCustom
                      headLabel={TABLE_HEAD}
                      rowCount={namespaces.length}
                      numSelected={table.selected.length}
                      onSelectAllRows={(checked) =>
                        table.onSelectAllRows(
                          checked,
                          namespaces.map((namespace) => namespace.id)
                        )
                      }
                    />

                    <TableBody>
                      {namespaces.map((namespace) => {
                        const store = CACHE_STORES.find((item) => item.id === namespace.store);
                        const isCold = namespace.hitRatePct < CACHE_HIT_RATE_FLOOR;

                        return (
                          <TableRow key={namespace.id} hover selected={table.selected.includes(namespace.id)}>
                            <TableCell padding="checkbox">
                              <Checkbox checked={table.selected.includes(namespace.id)} onClick={() => table.onSelectRow(namespace.id)} />
                            </TableCell>

                            <TableCell>
                              <Typography variant="subtitle2" sx={{ fontFamily: 'monospace' }}>
                                {namespace.key}
                              </Typography>

                              <Typography variant="caption" color="text.secondary">
                                {namespace.description}
                              </Typography>
                            </TableCell>

                            <TableCell>{store?.name}</TableCell>

                            <TableCell align="right">{fCount(namespace.keys)}</TableCell>

                            <TableCell align="right">{namespace.sizeMb >= 1024 ? `${(namespace.sizeMb / 1024).toFixed(1)} GB` : `${namespace.sizeMb} MB`}</TableCell>

                            <TableCell align="right">{fDuration(namespace.ttlSec)}</TableCell>

                            <TableCell align="right">
                              <Typography variant="body2" color={isCold ? 'warning.main' : 'success.main'}>
                                {fPct(namespace.hitRatePct)}
                              </Typography>
                            </TableCell>

                            <TableCell>
                              <Typography variant="body2">{fToNow(namespace.lastPurgedAt)}</Typography>

                              <Typography variant="caption" color="text.secondary">
                                by {namespace.purgedBy}
                              </Typography>
                            </TableCell>

                            <TableCell align="right">
                              <Button size="small" variant="outlined" color="error" onClick={() => handlePurge(namespace.id)}>
                                Purge
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </Scrollbar>
              </TableContainer>
            </Box>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={purgeConfirm.value}
        onClose={purgeConfirm.onFalse}
        title="Purge cache"
        content={`Invalidate ${table.selected.length} namespace${table.selected.length === 1 ? '' : 's'}? Traffic will hit the origin until they refill.`}
        action={
          <Button variant="contained" color="error" onClick={handlePurgeSelected}>
            Purge
          </Button>
        }
      />
    </>
  );
}
