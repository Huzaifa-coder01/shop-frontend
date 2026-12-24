import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import useScrollTrigger from '@mui/material/useScrollTrigger';

import { usePathname } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';
import { BackToTop } from 'src/components/animate/back-to-top';

import { useGetSettingsQuery } from 'src/store/Reducer/shop-api';

import { MOBILE_BOTTOM_NAV_HEIGHT } from './mobile-bottom-nav';

// These pages have their own buttons where the chat button would float.
// The product page links to WhatsApp from its details instead.
const BUSY_PAGES = /^\/(products\/|cart|checkout)/;

const bottomOffset = (extra) => ({ xs: MOBILE_BOTTOM_NAV_HEIGHT + 16 + extra, md: 32 + extra });

export function FloatingActions() {
  const { data: settings } = useGetSettingsQuery();
  const busy = BUSY_PAGES.test(usePathname());
  // On phones the button waits until the first screen, with its main call to action, has scrolled away
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 480 });
  const whatsapp = settings?.store?.whatsapp?.replace(/\D/g, '');

  return (
    <>
      {whatsapp && !busy && (
        <Tooltip title="Chat with us on WhatsApp" placement="left">
          <Fab
            component="a"
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Assalam o Alaikum! I have a question about your fabrics.')}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            sx={{
              position: 'fixed',
              display: { xs: scrolled ? 'inline-flex' : 'none', md: 'inline-flex' },
              width: { xs: 48, md: 52 },
              height: { xs: 48, md: 52 },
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
          display: { xs: 'none', md: 'inline-flex' },
          right: 38,
          bottom: bottomOffset(64),
          bgcolor: 'background.paper',
          color: 'text.primary',
          border: (theme) => `solid 1px ${theme.vars.palette.divider}`,
          '&:hover': { bgcolor: 'background.neutral' },
        }}
      />
    </>
  );
}
