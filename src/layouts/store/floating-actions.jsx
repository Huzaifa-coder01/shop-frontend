import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';

import { Iconify } from 'src/components/iconify';
import { BackToTop } from 'src/components/animate/back-to-top';

import { useGetSettingsQuery } from 'src/store/Reducer/shop-api';

import { MOBILE_BOTTOM_NAV_HEIGHT } from './mobile-bottom-nav';

// ----------------------------------------------------------------------

// Keep floating buttons above the mobile bottom navigation
const bottomOffset = (extra) => ({ xs: MOBILE_BOTTOM_NAV_HEIGHT + 16 + extra, md: 32 + extra });

export function FloatingActions() {
  const { data: settings } = useGetSettingsQuery();
  const whatsapp = settings?.store?.whatsapp?.replace(/\D/g, '');

  return (
    <>
      {whatsapp && (
        <Tooltip title="Chat with us on WhatsApp" placement="left">
          <Fab
            component="a"
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Assalam o Alaikum! I have a question about your fabrics.')}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            sx={{
              position: 'fixed',
              width: { xs: 46, md: 56 },
              height: { xs: 46, md: 56 },
              right: { xs: 12, md: 32 },
              bottom: bottomOffset(0),
              zIndex: (theme) => theme.zIndex.speedDial,
              color: 'common.white',
              bgcolor: '#25D366',
              '&:hover': { bgcolor: '#1DA851' },
            }}
          >
            <Iconify icon="ri:whatsapp-fill" sx={{ width: { xs: 24, md: 30 }, height: { xs: 24, md: 30 } }} />
          </Fab>
        </Tooltip>
      )}

      <BackToTop
        value={15}
        size="small"
        sx={{
          width: 40,
          height: 40,
          right: { xs: 15, md: 40 },
          bottom: bottomOffset(64),
          bgcolor: 'background.paper',
          color: 'primary.main',
          '&:hover': { bgcolor: 'background.neutral' },
        }}
      />
    </>
  );
}
