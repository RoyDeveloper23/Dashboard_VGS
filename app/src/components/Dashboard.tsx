import { lazy, Suspense, useMemo, useState } from 'react'
import { Alert, Box, Container, Stack } from '@mui/material'
import type { GameRecord, TableColumn } from '../types/sales'
import { mockGames } from '../data/mockGames'
import FilterBar from './FilterBar'
import Header from './Header'
import KPISection from './KPISection'
import SalesTable from './SalesTable'

const ChartsSection = lazy(() => import('./ChartsSection'))

const TABLE_COLUMNS: TableColumn[] = [
  { key: 'Name', label: 'Nombre' },
  { key: 'Platform', label: 'Plataforma' },
  { key: 'Year', label: 'Año' },
  { key: 'Genre', label: 'Género' },
  { key: 'Global_Sales', label: 'Ventas Globales (USD)', align: 'right' },
]

function Dashboard() {
  const [selectedPlatform, setSelectedPlatform] = useState('All')
  const [selectedGenre, setSelectedGenre] = useState('All')

  const platforms = useMemo(
    () => [...new Set(mockGames.map((game) => game.Platform))].sort(),
    [],
  )
  const genres = useMemo(() => [...new Set(mockGames.map((game) => game.Genre))].sort(), [])

  const filteredGames = useMemo(
    () =>
      mockGames.filter(
        (game) =>
          (selectedPlatform === 'All' || game.Platform === selectedPlatform) &&
          (selectedGenre === 'All' || game.Genre === selectedGenre),
      ),
    [selectedGenre, selectedPlatform],
  )

  const dashboardData = useMemo(() => {
    const totalSales = filteredGames.reduce((sum, game) => sum + game.Global_Sales, 0)
    const topGame =
      filteredGames.reduce<GameRecord | null>(
        (current, game) => (!current || game.Global_Sales > current.Global_Sales ? game : current),
        null,
      )
    const yearlyMap = new Map<number, number>()
    const genreMap = new Map<string, number>()
    const platformMap = new Map<string, number>()

    for (const game of filteredGames) {
      const year = Number(game.Year.slice(0, 4))
      yearlyMap.set(year, (yearlyMap.get(year) ?? 0) + game.Global_Sales)
      genreMap.set(game.Genre, (genreMap.get(game.Genre) ?? 0) + game.Global_Sales)
      platformMap.set(game.Platform, (platformMap.get(game.Platform) ?? 0) + game.Global_Sales)
    }

    const platformSales = [...platformMap.entries()].sort((a, b) => b[1] - a[1])
    const topPlatforms = platformSales.slice(0, 5)
    const otherSales = platformSales.slice(5).reduce((sum, [, sales]) => sum + sales, 0)
    const platformGroups = [
      ...topPlatforms,
      ...(otherSales > 0 ? [['Otras', otherSales] as [string, number]] : []),
    ]

    return {
      totalSales,
      averageSales: filteredGames.length ? totalSales / filteredGames.length : 0,
      topGame,
      yearlySales: [...yearlyMap.entries()]
        .map(([year, sales]) => ({ year, sales }))
        .sort((a, b) => a.year - b.year),
      genreSales: [...genreMap.entries()]
        .map(([genre, sales]) => ({ genre, sales }))
        .sort((a, b) => b.sales - a.sales),
      platformShares: platformGroups.map(([platform, sales]) => ({
        platform,
        sales,
        percentage: totalSales ? (sales / totalSales) * 100 : 0,
      })),
      topGames: [...filteredGames]
        .sort((a, b) => b.Global_Sales - a.Global_Sales)
        .slice(0, 5),
    }
  }, [filteredGames])

  return (
    <Box sx={{ bgcolor: '#F4F6F8', minHeight: '100vh' }}>
      <Header />
      <Container maxWidth="xl" sx={{ py: { xs: 2.5, md: 3 } }}>
        <Stack spacing={2}>
          <FilterBar
            platforms={platforms}
            selectedPlatform={selectedPlatform}
            onPlatformChange={setSelectedPlatform}
            genres={genres}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
          />
          {filteredGames.length === 0 && (
            <Alert severity="info">No hay resultados para la combinación de filtros seleccionada.</Alert>
          )}
          <KPISection
            totalSales={dashboardData.totalSales}
            averageSales={dashboardData.averageSales}
            topGame={dashboardData.topGame}
          />
          <Suspense fallback={<Box sx={{ minHeight: 220 }} />}>
            <ChartsSection
              yearlySales={dashboardData.yearlySales}
              genreSales={dashboardData.genreSales}
              platformShares={dashboardData.platformShares}
              totalSales={dashboardData.totalSales}
            />
          </Suspense>
          <SalesTable rows={dashboardData.topGames} columns={TABLE_COLUMNS} />
        </Stack>
      </Container>
    </Box>
  )
}

export default Dashboard
