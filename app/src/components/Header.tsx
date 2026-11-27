import { Box, Typography } from '@mui/material'

function Header() {
  return (
    <Box
      component="header"
      sx={{
        alignItems: 'center',
        bgcolor: '#1A2436',
        color: '#FFFFFF',
        display: 'flex',
        justifyContent: 'space-between',
        minHeight: 56,
        px: { xs: 2, md: 3 },
        py: 1.25,
      }}
    >
      <Typography component="h1" sx={{ fontSize: { xs: 15, sm: 18 }, fontWeight: 700 }}>
        Global Video Game Sales &amp; Market Trends Dashboard
      </Typography>
      <Typography sx={{ color: '#B8C0D0', display: { xs: 'none', sm: 'block' }, fontSize: 12 }}>
        Sprint 2 - Datos de ejemplo (vgsales)
      </Typography>
    </Box>
  )
}

export default Header
