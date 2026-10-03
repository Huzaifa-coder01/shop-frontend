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
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { useSetState } from 'src/hooks/use-set-state';
import { fToNow } from 'src/utils/format-time';

import { createFilterField } from 'src/components/generic-table/table-filter-fields';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData, TableSelectedAction, useTable } from 'src/components/table';

import { JOB_STATUS_COLOR, QUEUE_STATUS_COLOR, canRetry, fCount, fDuration, fMs, getDrainEstimate, getQueueStatus, TABLE_MAX_HEIGHT } from '../system-health-config';
import { getJobs, getQueues, retryJob, retryJobs, toggleQueuePaused } from '../mocks/mock-system-health';

const QUEUE_HEAD = [
  { id: 'name', label: 'Queue', minWidth: 180 },
  { id: 'status', label: 'Status', minWidth: 130 },
  { id: 'depth', label: 'Waiting', align: 'right', minWidth: 110 },
  { id: 'throughput', label: 'Throughput', align: 'right', minWidth: 130 },
  { id: 'drain', label: 'Drains in', align: 'right', minWidth: 110 },
  { id: 'oldest', label: 'Oldest job', align: 'right', minWidth: 110 },
  { id: 'failed', label: 'Failed 24h', align: 'right', minWidth: 110 },
  { id: 'completed', label: 'Done 24h', align: 'right', minWidth: 110 },
  { id: 'workers', label: 'Workers', align: 'right', minWidth: 90 },
  { id: 'actions', label: '', align: 'right', minWidth: 120 },
];

const JOB_HEAD = [
  { id: 'name', label: 'Job', minWidth: 220 },
  { id: 'queue', label: 'Queue', minWidth: 160 },
  { id: 'reference', label: 'Reference', minWidth: 130 },
  { id: 'status', label: 'Status', minWidth: 120 },
  { id: 'attempts', label: 'Attempts', align: 'right', minWidth: 100 },
  { id: 'duration', label: 'Duration', align: 'right', minWidth: 110 },
  { id: 'queued', label: 'Queued', align: 'right', minWidth: 120 },
  { id: 'actions', label: '', align: 'right', minWidth: 110 },
];

const FILTER_FIELDS = [
  createFilterField.search({ placeholder: 'Search job name, reference or error...', size: 'small' }),
  createFilterField.select({
    key: 'queue',
    label: 'Queue',
    options: [{ value: 'all', label: 'All queues' }, ...getQueues().map((queue) => ({ value: queue.name, label: queue.name }))],
    size: 'small',
  }),
  createFilterField.select({
    key: 'status',
    label: 'Status',
    options: [
      { value: 'all', label: 'All statuses' },
      { value: 'Failed', label: 'Failed' },
      { value: 'Retrying', label: 'Retrying' },
      { value: 'Queued', label: 'Queued' },
      { value: 'Succeeded', label: 'Succeeded' },
    ],
    size: 'small',
  }),
];

const DEFAULT_FILTERS = FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

function matchesFilters(job, state) {
  if (state.queue !== 'all' && job.queue !== state.queue) return false;
  if (state.status !== 'all' && job.status !== state.status) return false;

  if (state.search) {
    const haystack = `${job.name} ${job.reference} ${job.error ?? ''}`.toLowerCase();
    if (!haystack.includes(state.search.toLowerCase())) return false;
  }

  return true;
}

export function QueuesJobsSection() {
  const table = useTable({ defaultRowsPerPage: 25, defaultDense: true });
  const filters = useSetState(DEFAULT_FILTERS);

  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  const queues = getQueues();
  const jobs = getJobs();

  const filtered = useMemo(() => jobs.filter((job) => matchesFilters(job, filters.state)), [jobs, filters.state]);

  // Only failed jobs with attempts left can actually be retried
  const retryableIds = useMemo(() => filtered.filter(canRetry).map((job) => job.id), [filtered]);
  const selectedRetryable = table.selected.filter((id) => retryableIds.includes(id));

  const totals = useMemo(
    () => ({
      waiting: queues.reduce((sum, queue) => sum + queue.depth, 0),
      failed: queues.reduce((sum, queue) => sum + queue.failed24h, 0),
      completed: queues.reduce((sum, queue) => sum + queue.completed24h, 0),
      stalled: queues.filter((queue) => getQueueStatus(queue) === 'Stalled' || getQueueStatus(queue) === 'Backlogged').length,
    }),
    [queues]
  );

  const handleRetry = useCallback(
    (jobId) => {
      retryJob(jobId);
      refresh();
    },
    [refresh]
  );

  const handleRetrySelected = useCallback(() => {
    retryJobs(selectedRetryable);
    table.onSelectAllRows(false, []);
    refresh();
  }, [selectedRetryable, table, refresh]);

  const handleTogglePause = useCallback(
    (queueId) => {
      toggleQueuePaused(queueId);
      refresh();
    },
    [refresh]
  );

  const handleFilterChange = useCallback(
    (key, value) => {
      filters.setField(key, value);
      table.onResetPage();
    },
    [filters, table]
  );

  return (
    <Grid container spacing={3} key={revision}>
      <Grid xs={12}>
        <Card>
          <CardHeader title="Queues" subheader="Depth against throughput — pause a queue to stop workers picking up new jobs" />

          <Scrollbar sx={{ mt: 1, maxHeight: TABLE_MAX_HEIGHT }}>
            <Table stickyHeader size="small" sx={{ minWidth: 1180 }}>
              <TableHeadCustom headLabel={QUEUE_HEAD} />

              <TableBody>
                {queues.map((queue) => {
                  const status = getQueueStatus(queue);
                  const drain = getDrainEstimate(queue);
                  const load = Math.min(100, (queue.depth / Math.max(queue.throughputPerMin * 5, 1)) * 100);

                  return (
                    <TableRow key={queue.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2" sx={{ fontFamily: 'monospace' }}>
                          {queue.name}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Label variant="soft" color={QUEUE_STATUS_COLOR[status]}>
                          {status}
                        </Label>
                      </TableCell>

                      <TableCell align="right" sx={{ minWidth: 140 }}>
                        <Typography variant="body2">{fCount(queue.depth)}</Typography>

                        <LinearProgress
                          variant="determinate"
                          value={load}
                          color={QUEUE_STATUS_COLOR[status] === 'default' ? 'inherit' : QUEUE_STATUS_COLOR[status]}
                          sx={{ height: 6, borderRadius: 1, mt: 0.5 }}
                        />
                      </TableCell>

                      <TableCell align="right">{fCount(queue.throughputPerMin)}/min</TableCell>

                      <TableCell align="right">{drain ? fDuration(drain) : '—'}</TableCell>

                      <TableCell align="right">{queue.oldestJobAgeSec ? fDuration(queue.oldestJobAgeSec) : '—'}</TableCell>

                      <TableCell align="right">
                        <Typography variant="body2" color={queue.failed24h ? 'error.main' : 'text.primary'}>
                          {fCount(queue.failed24h)}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">{fCount(queue.completed24h)}</TableCell>

                      <TableCell align="right">{queue.workers}</TableCell>

                      <TableCell align="right">
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<Iconify icon={queue.paused ? 'solar:play-bold' : 'solar:pause-bold'} width={16} />}
                          onClick={() => handleTogglePause(queue.id)}
                        >
                          {queue.paused ? 'Resume' : 'Pause'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>

      <Grid xs={12}>
        <Card>
          <CardHeader title="Jobs" subheader="Select failed jobs to retry them together. A job that has used every attempt cannot be retried." />

          <FlexibleTableToolbar filterFields={FILTER_FIELDS} filterValues={filters.state} onFilterChange={handleFilterChange} />

          <Box sx={{ position: 'relative' }}>
            <TableSelectedAction
              dense={table.dense}
              numSelected={table.selected.length}
              rowCount={filtered.length}
              onSelectAllRows={(checked) =>
                table.onSelectAllRows(
                  checked,
                  filtered.map((job) => job.id)
                )
              }
              action={
                <Tooltip title={selectedRetryable.length ? 'Retry the failed jobs in this selection' : 'Nothing in this selection can be retried'}>
                  <span>
                    <Button
                      color="warning"
                      variant="soft"
                      disabled={!selectedRetryable.length}
                      startIcon={<Iconify icon="solar:restart-bold" width={18} />}
                      onClick={handleRetrySelected}
                    >
                      Retry {selectedRetryable.length || ''}
                    </Button>
                  </span>
                </Tooltip>
              }
            />

            <TableContainer>
              <Scrollbar sx={{ maxHeight: TABLE_MAX_HEIGHT }}>
                <Table stickyHeader size="small" sx={{ minWidth: 1080 }}>
                  <TableHeadCustom
                    headLabel={JOB_HEAD}
                    rowCount={filtered.length}
                    numSelected={table.selected.length}
                    onSelectAllRows={(checked) =>
                      table.onSelectAllRows(
                        checked,
                        filtered.map((job) => job.id)
                      )
                    }
                  />

                  <TableBody>
                    {filtered.map((job) => (
                      <TableRow key={job.id} hover selected={table.selected.includes(job.id)}>
                        <TableCell padding="checkbox">
                          <Checkbox checked={table.selected.includes(job.id)} onClick={() => table.onSelectRow(job.id)} />
                        </TableCell>

                        <TableCell>
                          <Typography variant="subtitle2">{job.name}</Typography>

                          {job.error && (
                            <Typography variant="caption" color="error.main" sx={{ display: 'block' }}>
                              {job.error}
                            </Typography>
                          )}
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                            {job.queue}
                          </Typography>
                        </TableCell>

                        <TableCell>{job.reference}</TableCell>

                        <TableCell>
                          <Label variant="soft" color={JOB_STATUS_COLOR[job.status]}>
                            {job.status}
                          </Label>
                        </TableCell>

                        <TableCell align="right">
                          <Typography variant="body2" color={job.attempts >= job.maxAttempts ? 'error.main' : 'text.primary'}>
                            {job.attempts} / {job.maxAttempts}
                          </Typography>
                        </TableCell>

                        <TableCell align="right">{job.durationMs ? fMs(job.durationMs) : '—'}</TableCell>

                        <TableCell align="right">
                          <Typography variant="caption" color="text.secondary">
                            {fToNow(job.queuedAt)}
                          </Typography>
                        </TableCell>

                        <TableCell align="right">
                          <Tooltip title={canRetry(job) ? 'Retry this job' : 'No attempts left'}>
                            <span>
                              <Button size="small" variant="outlined" disabled={!canRetry(job)} onClick={() => handleRetry(job.id)}>
                                Retry
                              </Button>
                            </span>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}

                    <TableNoData notFound={!filtered.length} />
                  </TableBody>
                </Table>
              </Scrollbar>
            </TableContainer>
          </Box>
        </Card>
      </Grid>
    </Grid>
  );
}
