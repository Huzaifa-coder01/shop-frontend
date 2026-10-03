import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

export function AdminComingSoonView({ title, description }) {
  return (
    <Container maxWidth="md">
      <Box
        sx={(theme) => ({
          minHeight: 'calc(100vh - 220px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          position: 'relative',
          '&:before, &:after': {
            content: '""',
            position: 'absolute',
            borderRadius: '50%',
            filter: 'blur(50px)',
            opacity: 0.7,
            pointerEvents: 'none',
          },
          '&:before': {
            width: 220,
            height: 220,
            top: { xs: 40, md: 80 },
            left: { xs: -60, md: -20 },
            bgcolor: theme.vars.palette.primary.lighter,
          },
          '&:after': {
            width: 260,
            height: 260,
            right: { xs: -70, md: -40 },
            bottom: { xs: 20, md: 40 },
            bgcolor: theme.vars.palette.info.lighter,
          },
        })}
      >
        <Box
          sx={(theme) => ({
            width: 1,
            position: 'relative',
            zIndex: 1,
            maxWidth: 860,
            borderRadius: 4,
            px: { xs: 3, md: 8 },
            py: { xs: 6, md: 9 },
            bgcolor: 'background.paper',
            border: `1px solid ${theme.vars.palette.divider}`,
            boxShadow: theme.customShadows.z24,
            backgroundImage: `linear-gradient(180deg, ${theme.vars.palette.background.paper} 0%, ${theme.vars.palette.grey[theme.palette.mode === 'light' ? 100 : 900]} 100%)`,
          })}
        >
          <Box
            sx={{
              mb: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.5,
              flexWrap: 'wrap',
            }}
          >
            <Chip label={title} color="primary" variant="soft" sx={{ px: 1, height: 32 }} />

            <Typography
              variant="overline"
              sx={{
                color: 'text.secondary',
                letterSpacing: 2.4,
                lineHeight: 1,
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              ADMIN MODULE
            </Typography>
          </Box>

          <Typography
            variant="h1"
            sx={{
              mt: 0,
              mb: 2,
              fontSize: { xs: 48, sm: 64, md: 80 },
              lineHeight: 1,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            Coming Soon
          </Typography>

          <Typography
            sx={{
              mx: 'auto',
              mb: 5,
              maxWidth: 560,
              color: 'text.secondary',
              fontSize: { xs: 16, md: 16 },
              lineHeight: 1.7,
            }}
          >
            {description || `${title} is currently in progress. The route and page structure are ready, and this section will be released with the full admin experience soon.`}
          </Typography>

          <Button
            variant="contained"
            size="large"
            disableElevation
            sx={{
              minWidth: 220,
              borderRadius: 2,
              px: 4,
              fontSize: 15,
              fontWeight: 600,
              textTransform: 'none',
            }}
          >
            In Development
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
