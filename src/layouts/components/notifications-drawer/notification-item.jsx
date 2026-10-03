import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';

import { fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function NotificationItem({ notification }) {
  const renderAvatar = (
    <ListItemAvatar>
      {notification.avatarUrl ? (
        <Box sx={{ position: 'relative' }}>
          <Avatar src={notification.avatarUrl} sx={{ width: 44, height: 44, bgcolor: 'background.neutral' }} />

          {!!notification.statusDot && (
            <Box
              sx={{
                right: -1,
                bottom: -1,
                width: 14,
                height: 14,
                borderRadius: '50%',
                border: (theme) => `2px solid ${theme.vars.palette.background.paper}`,
                bgcolor: notification.statusDot,
                position: 'absolute',
              }}
            />
          )}
        </Box>
      ) : notification.initials ? (
        <Avatar
          sx={{
            width: 44,
            height: 44,
            color: notification.iconColor || 'text.primary',
            bgcolor: notification.iconBg || 'background.neutral',
            fontWeight: 700,
            fontSize: 22,
          }}
        >
          {notification.initials}
        </Avatar>
      ) : (
        <Avatar
          sx={{
            width: 44,
            height: 44,
            color: 'primary.main',
            bgcolor: 'primary.lighter',
          }}
        >
          <Iconify icon={notification.icon || 'solar:bell-bing-bold-duotone'} width={24} />
        </Avatar>
      )}
    </ListItemAvatar>
  );

  return (
    <ListItemButton
      disableRipple
      sx={{
        px: 2,
        py: 1.5,
        alignItems: 'flex-start',
        borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}`,
      }}
    >
      {renderAvatar}

      <Stack sx={{ flexGrow: 1 }}>
        <Typography sx={{ lineHeight: 1.35, fontWeight: 600, fontSize: 15, color: 'text.primary' }}>{notification.title}</Typography>

        <Stack
          direction="row"
          alignItems="center"
          sx={{ mt: 0.25, fontSize: 13, color: 'text.secondary' }}
          divider={
            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: '50%',
                mx: 0.9,
                bgcolor: 'text.disabled',
              }}
            />
          }
        >
          <span>{fToNow(notification.createdAt)}</span>
          <span>{notification.category}</span>
        </Stack>

        {!!notification.actions?.length && (
          <Stack direction="row" spacing={1} sx={{ mt: 1.1 }}>
            {notification.actions.map((action) => (
              <Button key={action.label} size="small" variant={action.variant || 'outlined'}>
                {action.label}
              </Button>
            ))}
          </Stack>
        )}

        {!!notification.context && (
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              mt: 1,
              px: 1,
              py: 0.6,
              borderRadius: 1,
              bgcolor: 'background.neutral',
              width: 'fit-content',
            }}
          >
            {!!notification.contextIcon && <Iconify icon={notification.contextIcon} width={16} />}
            <Typography variant="body2">{notification.context}</Typography>
          </Stack>
        )}

        {!!notification.quote && (
          <Typography
            variant="body2"
            sx={{
              mt: 1,
              px: 1,
              py: 0.7,
              borderRadius: 1,
              color: 'text.secondary',
              bgcolor: 'background.neutral',
            }}
          >
            {notification.quote}
          </Typography>
        )}
      </Stack>

      {notification.isUnRead && (
        <Box
          sx={{
            mt: 0.7,
            ml: 1,
            width: 8,
            height: 8,
            borderRadius: '50%',
            bgcolor: 'info.main',
          }}
        />
      )}
    </ListItemButton>
  );
}
