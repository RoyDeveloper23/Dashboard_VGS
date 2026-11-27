export interface GameRecord {
  Rank: number
  Name: string
  Platform: string
  Year: string
  Genre: string
  Publisher: string
  NA_Sales: number
  EU_Sales: number
  JP_Sales: number
  Other_Sales: number
  Global_Sales: number
}

export interface YearlySales {
  year: number
  sales: number
}

export interface GenreSales {
  genre: string
  sales: number
}

export interface PlatformShare {
  platform: string
  sales: number
  percentage: number
}

export interface TableColumn {
  key: keyof GameRecord
  label: string
  align?: 'left' | 'right' | 'center'
}
