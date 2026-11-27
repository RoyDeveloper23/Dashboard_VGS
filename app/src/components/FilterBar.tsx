import { Grid } from '@mui/material'
import GenreFilter from './GenreFilter'
import PlatformFilter from './PlatformFilter'

interface FilterBarProps {
  platforms: string[]
  selectedPlatform: string
  onPlatformChange: (platform: string) => void
  genres: string[]
  selectedGenre: string
  onGenreChange: (genre: string) => void
}

function FilterBar({
  platforms,
  selectedPlatform,
  onPlatformChange,
  genres,
  selectedGenre,
  onGenreChange,
}: FilterBarProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 4, md: 3 }}>
        <PlatformFilter
          platforms={platforms}
          selectedPlatform={selectedPlatform}
          onPlatformChange={onPlatformChange}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 4, md: 3 }}>
        <GenreFilter genres={genres} selectedGenre={selectedGenre} onGenreChange={onGenreChange} />
      </Grid>
    </Grid>
  )
}

export default FilterBar
