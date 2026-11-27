import { Box, Paper, Typography } from '@mui/material'
import { LineChart } from '@mui/x-charts/LineChart'

interface SalesLineChartProps {
  data: { year: number; sales: number }[]
}

function SalesLineChart({ data }: SalesLineChartProps) {
  const sortedData = [...data].sort((a, b) => a.year - b.year)

  return (
    <Paper elevation={0} sx={{ border: '1px solid #E2E8F0', borderRadius: 3, height: '100%', p: 2 }}>
      <Typography sx={{ fontSize: 15, fontWeight: 700 }}>Evolución de Ventas Globales por Año</Typography>
      <Typography color="text.secondary" sx={{ fontSize: 11, mb: 1 }}>
        Year vs Global_Sales (millones)
      </Typography>
      {sortedData.length ? (
        <LineChart
          xAxis={[{ scaleType: 'point', data: sortedData.map(({ year }) => year) }]}
          series={[
            {
              data: sortedData.map(({ sales }) => Number(sales.toFixed(2))),
              color: '#2563EB',
              showMark: true,
              curve: 'linear',
            },
          ]}
          height={220}
          margin={{ left: 42, right: 12, top: 16, bottom: 30 }}
          grid={{ horizontal: true }}
          sx={{
            '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { stroke: '#CBD5E1' },
            '& .MuiChartsAxis-tickLabel': { fill: '#64748B', fontSize: 10 },
            '& .MuiChartsGrid-line': { stroke: '#EDF1F5' },
          }}
        />
      ) : (
        <Box sx={{ alignItems: 'center', color: 'text.secondary', display: 'flex', height: 220, justifyContent: 'center' }}>
          Sin datos para mostrar
        </Box>
      )}
    </Paper>
  )
}

export default SalesLineChart
