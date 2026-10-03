import { m } from 'framer-motion';
import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import Drawer from '@mui/material/Drawer';
import SvgIcon from '@mui/material/SvgIcon';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { varHover } from 'src/components/animate';
import { Scrollbar } from 'src/components/scrollbar';

import { NotificationItem } from './notification-item';

// ----------------------------------------------------------------------

const NOTIFICATION_DATA = [
  {
    id: 'ntf-001',
    title: 'Payment Declined - #FH39123',
    category: 'Transactions',
    createdAt: new Date(Date.now() - 1000 * 60 * 12),
    icon: 'solar:dollar-minimalistic-bold-duotone',
    iconColor: 'error.main',
    iconBg: 'error.lighter',
    isUnRead: true,
  },
  {
    id: 'ntf-002',
    title: 'Settlement completed for USD payout batch',
    category: 'Funds',
    createdAt: new Date(Date.now() - 1000 * 60 * 18),
    icon: 'solar:check-circle-bold-duotone',
    iconColor: 'success.main',
    iconBg: 'success.lighter',
    isUnRead: true,
  },
  {
    id: 'ntf-003',
    title: 'Chargeback raised - TRX-88931',
    category: 'Disputes & Fraud',
    createdAt: new Date(Date.now() - 1000 * 60 * 24),
    icon: 'solar:danger-triangle-bold-duotone',
    iconColor: 'warning.main',
    iconBg: 'warning.lighter',
    isUnRead: true,
  },
  {
    id: 'ntf-004',
    title: 'Kate generated a monthly revenue report',
    category: 'Revenue',
    createdAt: new Date(Date.now() - 1000 * 60 * 42),
    avatarUrl: 'https://api-dev-minimal-v6.vercel.app/assets/images/avatar/avatar-2.webp',
    actions: [
      { label: 'View', variant: 'contained' },
      { label: 'Download', variant: 'outlined' },
    ],
    isUnRead: false,
  },
  {
    id: 'ntf-005',
    title: 'System update available',
    category: 'Ver: 1.37.8',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    icon: 'solar:restart-bold-duotone',
    iconColor: 'text.primary',
    iconBg: 'background.neutral',
    isUnRead: false,
  },
  {
    id: 'ntf-006',
    title: 'Lori edited a product',
    category: 'Stock',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
    avatarUrl: 'https://api-dev-minimal-v6.vercel.app/assets/images/avatar/avatar-6.webp',
    statusDot: 'success.main',
    contextIcon: 'solar:sneakers-bold-duotone',
    context: 'BUT321 | Nike Running Shoes',
    isUnRead: false,
  },
  {
    id: 'ntf-007',
    title: 'Customer left a review',
    category: 'Product Page',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
    initials: 'JH',
    iconColor: 'success.main',
    iconBg: 'success.lighter',
    contextIcon: 'solar:bag-4-bold-duotone',
    context: 'CHPX21 | Timberland Boots',
    quote: '"The shoes are holding up really well..."',
    isUnRead: false,
  },
  {
    id: 'ntf-008',
    title: 'Customer abandoned a cart',
    category: 'Shopping',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
    icon: 'solar:cart-large-4-bold-duotone',
    iconColor: 'warning.main',
    iconBg: 'warning.lighter',
    isUnRead: false,
  },
  {
    id: 'ntf-009',
    title: 'Incoming transaction - GBP 820',
    category: 'Transactions',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14),
    icon: 'solar:wallet-money-bold-duotone',
    iconColor: 'primary.main',
    iconBg: 'primary.lighter',
    isUnRead: false,
  },
  {
    id: 'ntf-010',
    title: 'Virtual card VC-22018 was frozen',
    category: 'Virtual Cards',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18),
    icon: 'solar:card-bold-duotone',
    iconColor: 'error.main',
    iconBg: 'error.lighter',
    isUnRead: false,
  },
  {
    id: 'ntf-011',
    title: 'Cross-currency transfer completed',
    category: 'Currency',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22),
    icon: 'solar:dollar-minimalistic-bold-duotone',
    iconColor: 'success.main',
    iconBg: 'success.lighter',
    isUnRead: false,
  },
  {
    id: 'ntf-012',
    title: 'KYC verification failed for user #U-1392',
    category: 'User Management',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28),
    icon: 'solar:user-cross-rounded-bold-duotone',
    iconColor: 'error.main',
    iconBg: 'error.lighter',
    isUnRead: false,
  },
  {
    id: 'ntf-013',
    title: 'Manual review mode enabled by Ops Lead',
    category: 'Modes',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30),
    icon: 'solar:settings-bold-duotone',
    iconColor: 'warning.main',
    iconBg: 'warning.lighter',
    isUnRead: false,
  },
  {
    id: 'ntf-014',
    title: 'Payout queue delayed for 2 merchants',
    category: 'Funds',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 34),
    icon: 'solar:hourglass-bold-duotone',
    iconColor: 'warning.main',
    iconBg: 'warning.lighter',
    isUnRead: false,
  },
  {
    id: 'ntf-015',
    title: 'Suspicious login blocked from unknown device',
    category: 'Security',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 40),
    icon: 'solar:shield-keyhole-bold-duotone',
    iconColor: 'error.main',
    iconBg: 'error.lighter',
    isUnRead: false,
  },
];

// ----------------------------------------------------------------------

export function NotificationsDrawer({ sx, ...other }) {
  const drawer = useBoolean();

  const [notifications] = useState(NOTIFICATION_DATA);

  const totalUnRead = notifications.filter((item) => item.isUnRead === true).length;

  const renderHead = (
    <Stack direction="row" alignItems="center" sx={{ pt: 2.5, pb: 1.5, pl: 2, pr: 1, minHeight: 58 }}>
      <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
        Notifications
      </Typography>

      <IconButton onClick={drawer.onFalse} sx={{ display: { xs: 'inline-flex', sm: 'none' } }}>
        <Iconify icon="mingcute:close-line" />
      </IconButton>
    </Stack>
  );

  const renderList = (
    <Scrollbar sx={{ flexGrow: 1 }}>
      <Box component="ul" sx={{ m: 0, p: 0 }}>
        {notifications?.map((notification) => (
          <Box component="li" key={notification.id} sx={{ display: 'flex' }}>
            <NotificationItem notification={notification} />
          </Box>
        ))}
      </Box>
    </Scrollbar>
  );

  return (
    <>
      <IconButton component={m.button} whileTap="tap" whileHover="hover" variants={varHover(1.05)} onClick={drawer.onTrue} sx={sx} {...other}>
        <Badge badgeContent={totalUnRead} color="error">
          <SvgIcon>
            {/* https://icon-sets.iconify.design/solar/bell-bing-bold-duotone/ */}
            <path
              fill="currentColor"
              d="M18.75 9v.704c0 .845.24 1.671.692 2.374l1.108 1.723c1.011 1.574.239 3.713-1.52 4.21a25.794 25.794 0 0 1-14.06 0c-1.759-.497-2.531-2.636-1.52-4.21l1.108-1.723a4.393 4.393 0 0 0 .693-2.374V9c0-3.866 3.022-7 6.749-7s6.75 3.134 6.75 7"
              opacity="0.5"
            />
            <path fill="currentColor" d="M12.75 6a.75.75 0 0 0-1.5 0v4a.75.75 0 0 0 1.5 0zM7.243 18.545a5.002 5.002 0 0 0 9.513 0c-3.145.59-6.367.59-9.513 0" />
          </SvgIcon>
        </Badge>
      </IconButton>

      <Drawer
        open={drawer.value}
        onClose={drawer.onFalse}
        anchor="right"
        slotProps={{ backdrop: { invisible: true } }}
        PaperProps={{ sx: { width: 1, maxWidth: 420, display: 'flex', flexDirection: 'column' } }}
      >
        {renderHead}

        {renderList}
      </Drawer>
    </>
  );
}
