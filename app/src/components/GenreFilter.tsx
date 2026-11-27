import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'

interface GenreFilterProps {
  genres: string[]
  selectedGenre: string
  onGenreChange: (genre: string) => void
}

function GenreFilter({ genres, selectedGenre, onGenreChange }: GenreFilterProps) {
  return (
    <FormControl fullWidth size="small">
      <InputLabel id="genre-filter-label">Género</InputLabel>
      <Select
        labelId="genre-filter-label"
        label="Género"
        value={selectedGenre}
        onChange={(event) => onGenreChange(event.target.value)}
        renderValue={(value) => `Genre: ${value}`}
      >
        <MenuItem value="All">Genre: All</MenuItem>
        {genres.map((genre) => (
          <MenuItem key={genre} value={genre}>
            {genre}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export default GenreFilter
