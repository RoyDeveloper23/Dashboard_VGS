import { Box, Paper, Typography } from '@mui/material'
import { BarChart } from '@mui/x-charts/BarChart'

interface GenreBarChartProps {
  data: { genre: string; sales: number }[]
}

function GenreBarChart({ data }: GenreBarChartProps) {
  const sortedData = [...data].sort((a, b) => b.sales - a.sales)

  return (
    <Paper elevation={0} sx={{ border: '1px solid #E2E8F0', borderRadius: 3, height: '100%', p: 2 }}>
      <Typography sx={{ fontSize: 15, fontWeight: 700 }}>Ventas Totales por Género de Juego</Typography>
      <Typography color="text.secondary" sx={{ fontSize: 11, mb: 1 }}>
        Genre vs Global_Sales (millones)
      </Typography>
      {sortedData.length ? (
        <BarChart
          layout="horizontal"
          yAxis={[{ scaleType: 'band', data: sortedData.map(({ genre }) => genre), width: 92 }]}
          series={[
            {
              data: sortedData.map(({ sales }) => Number(sales.toFixed(2))),
              color: '#2563EB',
              valueFormatter: (value) => (value === null ? '' : `${value.toFixed(2)}M`),
            },
          ]}
          height={220}
          margin={{ left: 4, right: 28, top: 8, bottom: 30 }}
          grid={{ vertical: true }}
          sx={{
            '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { stroke: '#CBD5E1' },
            '& .MuiChartsAxis-tickLabel': { fill: '#475569', fontSize: 10 },
            '& .MuiChartsGrid-line': { stroke: '#EDF1F5' },
            '& .MuiBarElement-root': { rx: 3 },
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

export default GenreBarChart
