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

import { useBoolean } from 'src/hooks/use-boolean';
import { fDate, fToNow } from 'src/utils/format-time';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { BLACKLIST_TYPE_COLOR, BLACKLIST_TYPE_ICON, fCount, TABLE_MAX_HEIGHT } from '../system-health-config';
import { getBlacklist, removeFromBlacklist } from '../mocks/mock-security';

const TABLE_HEAD = [
  { id: 'type', label: 'Type', minWidth: 160 },
  { id: 'value', label: 'Entry', minWidth: 320 },
  { id: 'reason', label: 'Why', minWidth: 320 },
  { id: 'scope', label: 'Scope', minWidth: 110 },
  { id: 'hits', label: 'Blocked', align: 'right', minWidth: 110 },
  { id: 'added', label: 'Added', minWidth: 150 },
  { id: 'expires', label: 'Expires', minWidth: 130 },
  { id: 'actions', label: '', align: 'right', minWidth: 110 },
];

export function BlacklistSection() {
  const [revision, setRevision] = useState(0);
  const [target, setTarget] = useState(null);
  const removeConfirm = useBoolean();

  const blacklist = getBlacklist();

  const summary = useMemo(
    () => ({
      total: blacklist.length,
      hits: blacklist.reduce((sum, entry) => sum + entry.hits, 0),
      byType: blacklist.reduce((acc, entry) => {
        acc[entry.entryType] = (acc[entry.entryType] || 0) + 1;
        return acc;
      }, {}),
    }),
    [blacklist]
  );

  const handleRemove = useCallback(() => {
    if (target) removeFromBlacklist(target.id);
    removeConfirm.onFalse();
    setTarget(null);
    setRevision((value) => value + 1);
  }, [target, removeConfirm]);

  return (
    <>
      <Grid container spacing={3} key={revision}>
        <Grid xs={12}>
          <Card>
            <CardHeader
              title="Blacklist"
              subheader={
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mt: 0.5 }}>
                  <Typography variant="body2" color="text.secondary">
                    {summary.total} entries have blocked {fCount(summary.hits)} attempts —
                  </Typography>

                  {Object.entries(summary.byType).map(([type, count]) => (
                    <Label key={type} variant="soft" color={BLACKLIST_TYPE_COLOR[type]}>
                      {count} {type.toLowerCase()}
                    </Label>
                  ))}
                </Stack>
              }
            />

            <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
              <Table stickyHeader size="small" sx={{ minWidth: 1480 }}>
                <TableHeadCustom headLabel={TABLE_HEAD} />

                <TableBody>
                  {blacklist.map((entry) => {
                    const expired = entry.expiresAt && new Date(entry.expiresAt).getTime() < Date.now();

                    return (
                      <TableRow key={entry.id} hover>
                        <TableCell>
                          <Label
                            variant="soft"
                            color={BLACKLIST_TYPE_COLOR[entry.entryType]}
                            startIcon={<Iconify icon={BLACKLIST_TYPE_ICON[entry.entryType] ?? 'solar:forbidden-circle-bold'} />}
                          >
                            {entry.entryType}
                          </Label>
                        </TableCell>

                        <TableCell>
                          <Typography variant="subtitle2" sx={{ fontFamily: 'monospace' }}>
                            {entry.value}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {entry.reason}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2">{entry.scope}</Typography>
                        </TableCell>

                        <TableCell align="right">
                          <Typography variant="body2" color={entry.hits ? 'text.primary' : 'text.disabled'}>
                            {fCount(entry.hits)}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2">{fToNow(entry.addedAt)}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            by {entry.addedBy}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          {entry.expiresAt ? (
                            <Typography variant="body2" color={expired ? 'text.disabled' : 'warning.main'}>
                              {fDate(entry.expiresAt)}
                            </Typography>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              Permanent
                            </Typography>
                          )}
                        </TableCell>

                        <TableCell align="right">
                          <Tooltip title="Remove from the blacklist">
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => {
                                setTarget(entry);
                                removeConfirm.onTrue();
                              }}
                            >
                              Remove
                            </Button>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  <TableNoData notFound={!blacklist.length} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={removeConfirm.value}
        onClose={removeConfirm.onFalse}
        title="Remove from blacklist"
        content={
          <Box>
            Stop blocking <strong>{target?.value}</strong>? It has blocked {fCount(target?.hits)} attempt
            {target?.hits === 1 ? '' : 's'} since it was added.
          </Box>
        }
        action={
          <Button variant="contained" color="error" onClick={handleRemove}>
            Remove
          </Button>
        }
      />
    </>
  );
}
