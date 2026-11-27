import { Box, Grid, Paper, Typography } from '@mui/material'
import { PieChart } from '@mui/x-charts/PieChart'

interface PlatformDonutChartProps {
  data: { platform: string; sales: number; percentage: number }[]
  total: number
}

const COLORS = ['#3155D9', '#F59E0B', '#7C3AED', '#06B6D4', '#22C55E', '#AAB3C0']

function formatTotal(value: number) {
  return value >= 1000 ? `$${(value / 1000).toFixed(2)}B` : `$${value.toFixed(2)}M`
}

function PlatformDonutChart({ data, total }: PlatformDonutChartProps) {
  const chartData = data.map((item, index) => ({
    id: item.platform,
    label: item.platform,
    value: item.sales,
    color: COLORS[index % COLORS.length],
  }))

  return (
    <Paper elevation={0} sx={{ border: '1px solid #E2E8F0', borderRadius: 3, height: '100%', p: 2 }}>
      <Typography sx={{ fontSize: 15, fontWeight: 700 }}>Cuota de Mercado por Plataforma</Typography>
      <Typography color="text.secondary" sx={{ fontSize: 11, mb: 0.5 }}>
        Platform Share (% de ventas globales)
      </Typography>
      {data.length ? (
        <>
          <Box sx={{ height: 166, position: 'relative' }}>
            <PieChart
              series={[
                {
                  innerRadius: 54,
                  outerRadius: 79,
                  paddingAngle: 2,
                  cornerRadius: 3,
                  data: chartData,
                },
              ]}
              height={166}
              hideLegend
              margin={0}
            />
            <Box
              sx={{
                alignItems: 'center',
                display: 'flex',
                flexDirection: 'column',
                inset: 0,
                justifyContent: 'center',
                pointerEvents: 'none',
                position: 'absolute',
              }}
            >
              <Typography sx={{ fontSize: 16, fontWeight: 750 }}>{formatTotal(total)}</Typography>
              <Typography color="text.secondary" sx={{ fontSize: 10 }}>
                Total
              </Typography>
            </Box>
          </Box>
          <Grid container columnSpacing={1} rowSpacing={0.5}>
            {data.map((item, index) => (
              <Grid key={item.platform} size={{ xs: 6 }}>
                <Box sx={{ alignItems: 'center', display: 'flex', gap: 0.65 }}>
                  <Box sx={{ bgcolor: COLORS[index % COLORS.length], borderRadius: '50%', flexShrink: 0, height: 7, width: 7 }} />
                  <Typography color="text.secondary" noWrap sx={{ fontSize: 10 }}>
                    {item.platform} · {item.percentage.toFixed(1)}%
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </>
      ) : (
        <Box sx={{ alignItems: 'center', color: 'text.secondary', display: 'flex', height: 210, justifyContent: 'center' }}>
          Sin datos para mostrar
        </Box>
      )}
    </Paper>
  )
}

export default PlatformDonutChart
