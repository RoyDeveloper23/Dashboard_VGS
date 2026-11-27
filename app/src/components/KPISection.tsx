import { Grid } from '@mui/material'
import type { GameRecord } from '../types/sales'
import KPICard from './KPICard'

interface KPISectionProps {
  totalSales: number
  averageSales: number
  topGame: GameRecord | null
}

function formatSales(value: number, includeCurrency = true) {
  const formatted =
    value >= 1000 ? `$${(value / 1000).toFixed(2)}B` : `$${value.toFixed(2)}M`
  return includeCurrency ? `${formatted} USD` : formatted
}

function KPISection({ totalSales, averageSales, topGame }: KPISectionProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 4 }}>
        <KPICard title="Ventas Totales Globales" value={formatSales(totalSales)} accentColor="#3B82F6" />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <KPICard
          title="Promedio de Ventas por Juego"
          value={formatSales(averageSales)}
          accentColor="#06B6D4"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <KPICard
          title="Juego Más Vendido"
          value={topGame ? `${topGame.Name} - ${topGame.Global_Sales.toFixed(2)}M` : 'Sin resultados'}
          accentColor="#F59E0B"
        />
      </Grid>
    </Grid>
  )
}

export default KPISection
