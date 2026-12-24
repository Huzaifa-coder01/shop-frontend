import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import Tooltip from '@mui/material/Tooltip';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fShopDate } from 'src/utils/formatters';
import { REVIEW_STATUSES } from 'src/utils/constants';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { StatusChip } from 'src/components/shop/common';
import { DataTable, useConfirm, StatusTabs, TableToolbar, AdminPageHeader } from 'src/components/shop/admin';

import { useGetReviewsQuery, useDeleteReviewsMutation, useSetReviewStatusMutation } from 'src/store/Reducer/shop-api';

const ALL = 'all';

export function ReviewsView() {
  const query = useGetReviewsQuery({});
  const [setStatus] = useSetReviewStatusMutation();
  const [deleteReviews] = useDeleteReviewsMutation();
  const { confirm, dialog } = useConfirm();
  const [tab, setTab] = useState('Pending');
  const [search, setSearch] = useState('');
  const [rating, setRating] = useState(ALL);

  const base = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (query.data ?? []).filter(
      (r) =>
        (rating === ALL || String(r.rating) === rating) &&
        (!q || r.customerName.toLowerCase().includes(q) || r.productName.toLowerCase().includes(q) || r.comment.toLowerCase().includes(q))
    );
  }, [query.data, search, rating]);
  const rows = tab === ALL ? base : base.filter((r) => r.status === tab);

  const tabs = [ALL, ...REVIEW_STATUSES].map((value) => ({
    value,
    label: value === ALL ? 'All' : value,
    count: value === ALL ? base.length : base.filter((r) => r.status === value).length,
  }));

  const moderate = async (ids, status, clear) => {
    const result = await setStatus({ ids, status });
    if (result.error) toast.error(result.error.message);
    else toast.success(`${ids.length > 1 ? `${ids.length} reviews` : 'Review'} ${status.toLowerCase()}`);
    clear?.();
  };

  const remove = (ids, clear) =>
    confirm({
      title: ids.length > 1 ? `Delete ${ids.length} reviews?` : 'Delete review?',
      content: 'This permanently removes the review.',
      successMessage: 'Deleted',
      onConfirm: async () => {
        const result = await deleteReviews(ids);
        if (!result.error) clear?.();
        return result;
      },
    });

  const quickActions = (r) => (
    <Stack direction="row" justifyContent="flex-end" onClick={(e) => e.stopPropagation()}>
      {r.status !== 'Approved' && (
        <Tooltip title="Approve">
          <IconButton color="success" aria-label={`Approve review by ${r.customerName}`} onClick={() => moderate([r.id], 'Approved')}>
            <Iconify icon="solar:check-circle-bold" />
          </IconButton>
        </Tooltip>
      )}
      {r.status !== 'Rejected' && (
        <Tooltip title="Reject">
          <IconButton color="warning" aria-label={`Reject review by ${r.customerName}`} onClick={() => moderate([r.id], 'Rejected')}>
            <Iconify icon="solar:close-circle-bold" />
          </IconButton>
        </Tooltip>
      )}
      <Tooltip title="Delete">
        <IconButton color="error" aria-label={`Delete review by ${r.customerName}`} onClick={() => remove([r.id])}>
          <Iconify icon="solar:trash-bin-trash-linear" />
        </IconButton>
      </Tooltip>
    </Stack>
  );

  const columns = [
    { id: 'customerName', label: 'Customer', render: (r) => <Typography variant="subtitle2">{r.customerName}</Typography> },
    {
      id: 'productName',
      label: 'Product',
      render: (r) => (
        <Link component={RouterLink} href={paths.shop.product(r.productId)} target="_blank" variant="body2" color="inherit" onClick={(e) => e.stopPropagation()}>
          {r.productName}
        </Link>
      ),
    },
    { id: 'rating', label: 'Rating', render: (r) => <Rating value={r.rating} readOnly size="small" aria-label={`${r.rating} stars`} /> },
    {
      id: 'comment',
      label: 'Review',
      wrap: true,
      minWidth: 280,
      render: (r) => (
        <Typography variant="body2" sx={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {r.comment}
        </Typography>
      ),
    },
    { id: 'date', label: 'Date', render: (r) => fShopDate(r.date) },
    { id: 'status', label: 'Status', render: (r) => <StatusChip status={r.status} /> },
    { id: 'actions', label: '', sortable: false, align: 'right', render: quickActions },
  ];

  return (
    <>
      <AdminPageHeader title="Reviews" subtitle="Approve reviews before they appear on product pages" links={[{ name: 'Reviews' }]} />
      <DataTable
        ariaLabel="Reviews"
        columns={columns}
        rows={rows}
        loading={query.isLoading}
        error={query.error}
        onRetry={query.refetch}
        selectable
        defaultOrderBy="date"
        defaultOrder="desc"
        resetKey={`${tab}|${search}|${rating}`}
        emptyTitle={tab === 'Pending' ? 'All caught up — no reviews waiting' : 'No reviews found'}
        toolbar={
          <>
            <StatusTabs value={tab} onChange={setTab} options={tabs} />
            <TableToolbar
              search={search}
              onSearch={setSearch}
              searchPlaceholder="Search customer, product or text…"
              filters={[{ id: 'rating', label: 'Rating', value: rating, onChange: setRating, options: ['5', '4', '3', '2', '1'].map((v) => ({ value: v, label: `${v} stars` })) }]}
              canReset={!!search || rating !== ALL}
              onReset={() => {
                setSearch('');
                setRating(ALL);
              }}
            />
          </>
        }
        bulkActions={(ids, clear) => (
          <Stack direction="row" spacing={0.5}>
            <Button size="small" color="success" onClick={() => moderate(ids, 'Approved', clear)} startIcon={<Iconify icon="solar:check-circle-bold" />}>
              Approve
            </Button>
            <Button size="small" color="warning" onClick={() => moderate(ids, 'Rejected', clear)} startIcon={<Iconify icon="solar:close-circle-bold" />}>
              Reject
            </Button>
            <Button size="small" color="error" onClick={() => remove(ids, clear)} startIcon={<Iconify icon="solar:trash-bin-trash-linear" />}>
              Delete
            </Button>
          </Stack>
        )}
        renderMobileRow={(r, { selected, onSelect }) => (
          <Stack direction="row" spacing={1} alignItems="flex-start">
            <Checkbox checked={selected} onChange={onSelect} inputProps={{ 'aria-label': `Select review by ${r.customerName}` }} sx={{ ml: -1 }} />
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="subtitle2">{r.customerName}</Typography>
                <StatusChip status={r.status} />
              </Stack>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {r.productName} · {fShopDate(r.date)}
              </Typography>
              <Rating value={r.rating} readOnly size="small" sx={{ display: 'flex' }} />
              <Typography variant="body2">{r.comment}</Typography>
              {quickActions(r)}
            </Box>
          </Stack>
        )}
      />
      {dialog}
    </>
  );
}
