import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'

interface PlatformFilterProps {
  platforms: string[]
  selectedPlatform: string
  onPlatformChange: (platform: string) => void
}

function PlatformFilter({ platforms, selectedPlatform, onPlatformChange }: PlatformFilterProps) {
  return (
    <FormControl fullWidth size="small">
      <InputLabel id="platform-filter-label">Plataforma</InputLabel>
      <Select
        labelId="platform-filter-label"
        label="Plataforma"
        value={selectedPlatform}
        onChange={(event) => onPlatformChange(event.target.value)}
        renderValue={(value) => `Platform: ${value}`}
      >
        <MenuItem value="All">Platform: All</MenuItem>
        {platforms.map((platform) => (
          <MenuItem key={platform} value={platform}>
            {platform}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export default PlatformFilter
