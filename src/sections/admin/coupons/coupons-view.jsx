import { z as zod } from 'zod';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import InputAdornment from '@mui/material/InputAdornment';
import LinearProgress from '@mui/material/LinearProgress';

import { fPKR } from 'src/utils/currency';
import { DISCOUNT_TYPES } from 'src/utils/constants';
import { fShopDate, fInputDate } from 'src/utils/formatters';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';
import { StatusChip } from 'src/components/shop/common';
import { KpiGrid, DataTable, RowActions, useConfirm, TableToolbar, AdminPageHeader } from 'src/components/shop/admin';

import { getCouponState } from 'src/features/cart/pricing';
import { useGetCouponsQuery, useGetCouponSummaryQuery, useCreateCouponMutation, useDeleteCouponMutation, useUpdateCouponMutation } from 'src/store/Reducer/shop-api';

const optionalNumber = zod.preprocess((v) => (v === '' || v === 0 || v == null || Number.isNaN(v) ? null : Number(v)), zod.number().min(0).nullable());

const CouponSchema = zod
  .object({
    code: zod
      .string()
      .trim()
      .min(3, 'Code must be at least 3 characters')
      .regex(/^[A-Za-z0-9]+$/, 'Letters and numbers only'),
    type: zod.enum(['percentage', 'fixed']),
    value: zod.number({ invalid_type_error: 'Enter a value' }).positive('Discount must be greater than 0'),
    minOrder: zod.number().min(0),
    maxDiscount: optionalNumber,
    startDate: zod.string().min(1, 'Start date is required'),
    endDate: zod.string().min(1, 'End date is required'),
    usageLimit: optionalNumber,
    active: zod.boolean(),
  })
  .refine((d) => d.type !== 'percentage' || d.value <= 100, { message: 'Percentage cannot exceed 100', path: ['value'] })
  .refine((d) => d.endDate >= d.startDate, { message: 'End date must be after the start date', path: ['endDate'] });

const today = fInputDate(new Date());
const EMPTY = {
  code: '',
  type: 'percentage',
  value: 10,
  minOrder: 0,
  maxDiscount: 0,
  startDate: today,
  endDate: fInputDate(new Date(Date.now() + 30 * 864e5)),
  usageLimit: 0,
  active: true,
};

function CouponDialog({ open, coupon, onClose }) {
  const [createCoupon] = useCreateCouponMutation();
  const [updateCoupon] = useUpdateCouponMutation();
  const methods = useForm({ resolver: zodResolver(CouponSchema), defaultValues: EMPTY });
  const { reset, control, handleSubmit, formState } = methods;
  const type = useWatch({ control, name: 'type' });

  useEffect(() => {
    // Number inputs cannot hold null — use 0 ("none") in the form
    if (open) reset(coupon ? { ...EMPTY, ...coupon, maxDiscount: coupon.maxDiscount ?? 0, usageLimit: coupon.usageLimit ?? 0 } : EMPTY);
  }, [open, coupon, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const payload = { ...values, maxDiscount: values.type === 'percentage' ? values.maxDiscount : null };
    const result = coupon ? await updateCoupon({ id: coupon.id, ...payload }) : await createCoupon(payload);
    if (result.error) {
      toast.error(result.error.message);
      return;
    }
    toast.success(coupon ? 'Coupon updated' : `Coupon ${result.data.code} created`);
    onClose();
  });

  const pkr = { startAdornment: <InputAdornment position="start">PKR</InputAdornment> };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>{coupon ? `Edit ${coupon.code}` : 'Create coupon'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gap: 2.5, pt: 1, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
            <Field.Text name="code" label="Coupon code *" inputProps={{ style: { textTransform: 'uppercase' } }} helperText="Customers type this at checkout" />
            <Field.Select name="type" label="Discount type">
              {DISCOUNT_TYPES.map((t) => (
                <MenuItem key={t.value} value={t.value}>
                  {t.label}
                </MenuItem>
              ))}
            </Field.Select>
            <Field.Text
              name="value"
              label="Discount value *"
              type="number"
              InputProps={type === 'percentage' ? { endAdornment: <InputAdornment position="end">%</InputAdornment> } : pkr}
            />
            <Field.Text name="minOrder" label="Minimum order" type="number" InputProps={pkr} helperText="0 for no minimum" />
            {type === 'percentage' && <Field.Text name="maxDiscount" label="Maximum discount" type="number" InputProps={pkr} helperText="Leave empty for no cap" />}
            <Field.Text name="usageLimit" label="Usage limit" type="number" helperText="Leave empty for unlimited" />
            <Field.Text name="startDate" label="Start date *" type="date" InputLabelProps={{ shrink: true }} />
            <Field.Text name="endDate" label="End date *" type="date" InputLabelProps={{ shrink: true }} />
            <Field.Switch name="active" label="Active" />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" color="primary" loading={formState.isSubmitting}>
            {coupon ? 'Save' : 'Create coupon'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}

const describe = (c) =>
  `${c.type === 'percentage' ? `${c.value}% off` : `${fPKR(c.value)} off`}${c.minOrder ? ` · min ${fPKR(c.minOrder)}` : ''}${c.maxDiscount ? ` · max ${fPKR(c.maxDiscount)}` : ''}`;

export function CouponsView() {
  const query = useGetCouponsQuery();
  const { data: summary, isLoading: summaryLoading } = useGetCouponSummaryQuery();
  const [updateCoupon] = useUpdateCouponMutation();
  const [deleteCoupon] = useDeleteCouponMutation();
  const { confirm, dialog } = useConfirm();
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [state, setState] = useState('all');

  const coupons = useMemo(() => (query.data ?? []).map((c) => ({ ...c, state: getCouponState(c) })), [query.data]);
  const rows = coupons.filter((c) => (state === 'all' || c.state === state) && c.code.toLowerCase().includes(search.trim().toLowerCase()));

  const copy = (code) => {
    navigator.clipboard?.writeText(code);
    toast.success(`Copied ${code}`);
  };

  const columns = [
    {
      id: 'code',
      label: 'Code',
      render: (c) => (
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Box component="code" sx={{ px: 1, py: 0.25, borderRadius: 0.75, bgcolor: 'background.neutral', fontWeight: 700, letterSpacing: 1 }}>
            {c.code}
          </Box>
          <Tooltip title="Copy code">
            <Iconify
              icon="solar:copy-linear"
              width={16}
              role="button"
              aria-label={`Copy ${c.code}`}
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                copy(c.code);
              }}
              sx={{ cursor: 'pointer', color: 'text.secondary' }}
            />
          </Tooltip>
        </Stack>
      ),
    },
    { id: 'value', label: 'Discount', render: describe },
    { id: 'startDate', label: 'Valid', render: (c) => `${fShopDate(c.startDate)} – ${fShopDate(c.endDate)}` },
    {
      id: 'usedCount',
      label: 'Usage',
      render: (c) => (
        <Box sx={{ minWidth: 120 }}>
          <Typography variant="caption">
            {c.usedCount} / {c.usageLimit ?? '∞'}
          </Typography>
          {c.usageLimit && <LinearProgress variant="determinate" value={Math.min(100, (c.usedCount / c.usageLimit) * 100)} color="secondary" sx={{ height: 4, borderRadius: 1 }} />}
        </Box>
      ),
    },
    { id: 'state', label: 'Status', render: (c) => <StatusChip status={c.state} /> },
    {
      id: 'active',
      label: 'Enabled',
      align: 'center',
      sortValue: (c) => Number(c.active),
      render: (c) => (
        <Switch
          checked={c.active}
          onClick={(e) => e.stopPropagation()}
          onChange={async () => {
            const result = await updateCoupon({ id: c.id, active: !c.active });
            if (result.error) toast.error(result.error.message);
            else toast.success(`${c.code} ${c.active ? 'disabled' : 'enabled'}`);
          }}
          inputProps={{ 'aria-label': `Enable ${c.code}` }}
        />
      ),
    },
    {
      id: 'actions',
      label: '',
      sortable: false,
      align: 'right',
      render: (c) => (
        <RowActions
          label={`Actions for ${c.code}`}
          actions={[
            { label: 'Edit', icon: 'solar:pen-bold', onClick: () => setEditing(c) },
            { label: 'Copy code', icon: 'solar:copy-bold', onClick: () => copy(c.code) },
            {
              label: 'Delete',
              icon: 'solar:trash-bin-trash-bold',
              color: 'error',
              onClick: () =>
                confirm({
                  title: `Delete coupon ${c.code}?`,
                  content: 'Customers will no longer be able to use this code.',
                  successMessage: 'Coupon deleted',
                  onConfirm: () => deleteCoupon(c.id),
                }),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Coupons & Offers"
        subtitle="Discount codes customers can apply in the cart and at checkout"
        links={[{ name: 'Coupons & Offers' }]}
        actions={
          <Button variant="contained" color="primary" onClick={() => setEditing({})} startIcon={<Iconify icon="mingcute:add-line" />}>
            Create Coupon
          </Button>
        }
      />

      <KpiGrid
        loading={summaryLoading}
        sx={{ mb: 3 }}
        items={[
          { title: 'Active coupons', total: summary?.active, percent: summary?.activeChange, icon: 'solar:ticket-sale-bold-duotone', color: 'success' },
          { title: 'Scheduled', total: summary?.scheduled, percent: summary?.scheduledChange, icon: 'solar:calendar-bold-duotone', color: 'info' },
          { title: 'Total redemptions', total: summary?.redemptions, percent: summary?.redemptionsChange, icon: 'solar:cart-check-bold-duotone', color: 'primary' },
        ]}
      />

      <DataTable
        ariaLabel="Coupons"
        columns={columns}
        rows={rows}
        loading={query.isLoading}
        error={query.error}
        onRetry={query.refetch}
        defaultOrderBy="code"
        resetKey={`${state}|${search}`}
        onRowClick={(c) => setEditing(c)}
        emptyTitle="No coupons found"
        emptyAction={{ actionLabel: 'Create coupon', onAction: () => setEditing({}) }}
        toolbar={
          <TableToolbar
            search={search}
            onSearch={setSearch}
            searchPlaceholder="Search code…"
            filters={[{ id: 'state', label: 'Status', value: state, onChange: setState, options: ['Active', 'Scheduled', 'Expired', 'Inactive'] }]}
            canReset={!!search || state !== 'all'}
            onReset={() => {
              setSearch('');
              setState('all');
            }}
          />
        }
        renderMobileRow={(c) => (
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
            <Box>
              <Typography variant="subtitle2">{c.code}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {describe(c)}
              </Typography>
            </Box>
            <StatusChip status={c.state} />
          </Stack>
        )}
      />

      <CouponDialog open={!!editing} coupon={editing?.id ? editing : null} onClose={() => setEditing(null)} />
      {dialog}
    </>
  );
}
