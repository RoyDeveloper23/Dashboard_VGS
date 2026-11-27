import { Grid } from '@mui/material'
import type { GenreSales, PlatformShare, YearlySales } from '../types/sales'
import GenreBarChart from './GenreBarChart'
import PlatformDonutChart from './PlatformDonutChart'
import SalesLineChart from './SalesLineChart'

interface ChartsSectionProps {
  yearlySales: YearlySales[]
  genreSales: GenreSales[]
  platformShares: PlatformShare[]
  totalSales: number
}

function ChartsSection({ yearlySales, genreSales, platformShares, totalSales }: ChartsSectionProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, lg: 4 }}>
        <SalesLineChart data={yearlySales} />
      </Grid>
      <Grid size={{ xs: 12, lg: 4 }}>
        <GenreBarChart data={genreSales} />
      </Grid>
      <Grid size={{ xs: 12, lg: 4 }}>
        <PlatformDonutChart data={platformShares} total={totalSales} />
      </Grid>
    </Grid>
  )
}

export default ChartsSection
