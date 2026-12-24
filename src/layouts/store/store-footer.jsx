import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Unstable_Grid2 from '@mui/material/Unstable_Grid2';

import { RouterLink } from 'src/routes/components';

import { BRAND } from 'src/utils/constants';

import { Iconify } from 'src/components/iconify';
import { AppLogo, Selvedge } from 'src/components/shop/common';

import { useGetSettingsQuery } from 'src/store/Reducer/shop-api';
import { useLayoutSection } from 'src/features/homepage/use-homepage';

import { FOOTER_LINKS } from './nav-config';

const SOCIALS = [
  { key: 'facebook', label: 'Facebook', icon: 'ri:facebook-fill' },
  { key: 'instagram', label: 'Instagram', icon: 'ri:instagram-line' },
  { key: 'tiktok', label: 'TikTok', icon: 'ri:tiktok-fill' },
  { key: 'youtube', label: 'YouTube', icon: 'ri:youtube-fill' },
];

const PAYMENT_BADGES = ['Cash on Delivery', 'Bank Transfer', 'Nationwide Delivery'];

export function StoreFooter() {
  const section = useLayoutSection('footer');
  const { data: settings } = useGetSettingsQuery();
  const store = settings?.store;

  // The footer can be hidden from the CMS; keep a minimal copyright line for legal clarity
  if (!section) {
    return (
      <Box component="footer" sx={{ py: 3, textAlign: 'center', bgcolor: 'primary.darker', color: 'rgba(255, 255, 255, 0.72)' }}>
        <Typography variant="caption">
          © {new Date().getFullYear()} {BRAND.name}
        </Typography>
      </Box>
    );
  }

  const contacts = [
    store?.phone && { icon: 'solar:phone-bold', label: store.phone, href: `tel:${store.phone.replace(/\s/g, '')}` },
    store?.whatsapp && { icon: 'ri:whatsapp-fill', label: 'Chat on WhatsApp', href: `https://wa.me/${store.whatsapp.replace(/\D/g, '')}` },
    store?.email && { icon: 'solar:letter-bold', label: store.email, href: `mailto:${store.email}` },
    store?.address && { icon: 'solar:map-point-bold', label: store.address },
    store?.hours && { icon: 'solar:clock-circle-bold', label: store.hours },
  ].filter(Boolean);

  return (
    <Box component="footer" sx={{ bgcolor: 'primary.darker', color: 'rgba(255, 255, 255, 0.78)' }}>
      <Selvedge />

      <Container maxWidth="xl" sx={{ pt: { xs: 5, md: 8 }, pb: 4 }}>
        <Unstable_Grid2 container spacing={{ xs: 4, md: 6 }}>
          <Unstable_Grid2 xs={12} md={4}>
            <AppLogo inverted size={48} />
            <Typography variant="body2" sx={{ mt: 2.5, maxWidth: 360, lineHeight: 1.7 }}>
              {section.content.about}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              {SOCIALS.filter((s) => settings?.social?.[s.key]).map((social) => (
                <IconButton
                  key={social.key}
                  component="a"
                  href={settings.social[social.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${BRAND.name} on ${social.label}`}
                  sx={{ width: 44, height: 44, color: 'common.white', border: '1px solid rgba(255, 255, 255, 0.24)', '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' } }}
                >
                  <Iconify icon={social.icon} width={18} />
                </IconButton>
              ))}
            </Stack>
          </Unstable_Grid2>

          {FOOTER_LINKS.map((group) => (
            <Unstable_Grid2 key={group.heading} xs={6} sm={4} md={1.75}>
              <Typography component="h2" variant="subtitle2" sx={{ color: 'common.white' }}>
                {group.heading}
              </Typography>
              <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', p: 0, m: 0, mt: 2 }}>
                {group.items.map((item) => (
                  <li key={item.title}>
                    <Link component={RouterLink} href={item.href} variant="body2" underline="hover" sx={{ color: 'inherit', '&:hover': { color: 'common.white' } }}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </Stack>
            </Unstable_Grid2>
          ))}

          <Unstable_Grid2 xs={12} sm={12} md={2.75}>
            <Typography component="h2" variant="subtitle2" sx={{ color: 'common.white' }}>
              Contact us
            </Typography>
            <Stack component="address" spacing={1.5} sx={{ mt: 2, fontStyle: 'normal' }}>
              {contacts.map((item) => (
                <Stack key={item.label} direction="row" spacing={1.25} alignItems="flex-start">
                  <Iconify icon={item.icon} width={18} sx={{ mt: 0.25, flexShrink: 0, opacity: 0.8 }} />
                  {item.href ? (
                    <Link
                      href={item.href}
                      variant="body2"
                      underline="hover"
                      sx={{ minWidth: 0, color: 'inherit', overflowWrap: 'anywhere' }}
                      {...(item.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <Typography variant="body2">{item.label}</Typography>
                  )}
                </Stack>
              ))}
            </Stack>
          </Unstable_Grid2>
        </Unstable_Grid2>

        <Divider sx={{ my: 4, borderColor: 'rgba(255, 255, 255, 0.16)' }} />

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center" justifyContent="space-between">
          <Typography variant="caption">
            © {new Date().getFullYear()} {section.content.copyright}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" useFlexGap>
            {PAYMENT_BADGES.map((badge) => (
              <Box key={badge} sx={{ px: 1.25, py: 0.5, borderRadius: 0.75, typography: 'caption', border: '1px solid rgba(255, 255, 255, 0.24)' }}>
                {badge}
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
