import { Paper, Stack, Typography } from '@mui/material'

interface KPICardProps {
  title: string
  value: string | number
  accentColor: string
}

function KPICard({ title, value, accentColor }: KPICardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        border: '1px solid #E2E8F0',
        borderLeft: `5px solid ${accentColor}`,
        borderRadius: '12px',
        height: '100%',
        px: 2,
        py: 1.75,
      }}
    >
      <Stack spacing={0.25}>
        <Typography color="text.secondary" sx={{ fontSize: 12 }}>
          {title}
        </Typography>
        <Typography sx={{ color: '#1E293B', fontSize: { xs: 20, md: 22 }, fontWeight: 750, lineHeight: 1.3 }}>
          {value}
        </Typography>
      </Stack>
    </Paper>
  )
}

export default KPICard
