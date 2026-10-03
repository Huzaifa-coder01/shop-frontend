import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

function StateFrame({ icon, iconColor = 'text.disabled', title, description, action, compact, sx }) {
  return (
    <Stack alignItems="center" justifyContent="center" textAlign="center" spacing={1.5} sx={{ py: compact ? 4 : 8, px: 3, ...sx }}>
      {icon && (
        <Box
          sx={{
            width: compact ? 56 : 80,
            height: compact ? 56 : 80,
            display: 'grid',
            placeItems: 'center',
            borderRadius: '50%',
            bgcolor: 'background.neutral',
            color: iconColor,
          }}
        >
          <Iconify icon={icon} width={compact ? 28 : 40} />
        </Box>
      )}
      <Typography variant={compact ? 'subtitle1' : 'h6'}>{title}</Typography>
      {description && (
        <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 420 }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ pt: 1 }}>{action}</Box>}
    </Stack>
  );
}

export function EmptyState({ icon = 'solar:box-minimalistic-linear', title = 'Nothing here yet', description, actionLabel, actionHref, onAction, compact, sx }) {
  const action =
    actionLabel &&
    (actionHref ? (
      <Button component={RouterLink} href={actionHref} variant="contained" color="primary">
        {actionLabel}
      </Button>
    ) : (
      <Button variant="contained" color="primary" onClick={onAction}>
        {actionLabel}
      </Button>
    ));

  return <StateFrame icon={icon} title={title} description={description} action={action} compact={compact} sx={sx} />;
}

export function ErrorState({ title = 'Something went wrong', description = 'Please check your connection and try again.', onRetry, compact, sx }) {
  return (
    <StateFrame
      icon="solar:danger-triangle-linear"
      iconColor="error.main"
      title={title}
      description={description}
      compact={compact}
      sx={sx}
      action={
        onRetry && (
          <Button variant="outlined" color="primary" onClick={onRetry} startIcon={<Iconify icon="solar:restart-bold" />}>
            Try again
          </Button>
        )
      }
    />
  );
}

export function LoadingState({ label = 'Loading…', compact, sx }) {
  return (
    <Stack alignItems="center" justifyContent="center" spacing={2} sx={{ py: compact ? 4 : 10, ...sx }} role="status" aria-live="polite">
      <LinearProgress color="primary" aria-label={label} sx={{ width: 1, maxWidth: compact ? 200 : 320, height: compact ? 3 : 4, borderRadius: 1 }} />
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
    </Stack>
  );
}

export function ProductGridSkeleton({ count = 8, columns = { xs: 2, sm: 3, md: 4 } }) {
  return (
    <Box
      aria-busy
      aria-label="Loading products"
      sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: Object.fromEntries(Object.entries(columns).map(([bp, n]) => [bp, `repeat(${n}, 1fr)`])) }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Box key={index}>
          <Skeleton variant="rectangular" sx={{ aspectRatio: '3 / 4', height: 'auto', borderRadius: 2 }} />
          <Skeleton sx={{ mt: 1.5, width: '80%' }} />
          <Skeleton sx={{ width: '40%' }} />
        </Box>
      ))}
    </Box>
  );
}

/**
 * Renders loading / error / empty / content for an RTK Query result.
 */
export function QueryState({ query, loading, empty, isEmpty, errorTitle, children }) {
  if (query.isLoading) return loading ?? <LoadingState />;
  if (query.isError) return <ErrorState title={errorTitle} description={query.error?.message} onRetry={query.refetch} />;
  if (isEmpty ?? (Array.isArray(query.data) && !query.data.length)) return empty ?? <EmptyState />;
  return children;
}
