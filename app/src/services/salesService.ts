import { get, ref } from 'firebase/database'
import type { GameRecord } from '../types/sales'
import { db } from '../firebase/config'

const SALES_FIELDS = [
  'NA_Sales',
  'EU_Sales',
  'JP_Sales',
  'Other_Sales',
  'Global_Sales',
] as const

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isGameRecord(value: unknown): value is GameRecord {
  if (!isObject(value)) return false

  const stringFields = ['Name', 'Platform', 'Year', 'Genre', 'Publisher'] as const
  const hasValidStrings = stringFields.every((field) => {
    const fieldValue = value[field]
    return (
      typeof fieldValue === 'string' &&
      fieldValue.trim().length > 0 &&
      fieldValue.trim().toUpperCase() !== 'N/A'
    )
  })

  return (
    typeof value.Rank === 'number' &&
    Number.isInteger(value.Rank) &&
    value.Rank > 0 &&
    hasValidStrings &&
    typeof value.Year === 'string' &&
    /^\d{4}-01-01$/.test(value.Year) &&
    SALES_FIELDS.every((field) => {
      const sales = value[field]
      return typeof sales === 'number' && Number.isFinite(sales) && sales >= 0
    })
  )
}

function normalizeGameRecord(value: unknown): GameRecord | null {
  if (!isGameRecord(value)) return null

  return {
    ...value,
    Name: value.Name.trim(),
    Platform: value.Platform.trim(),
    Year: value.Year.trim(),
    Genre: value.Genre.trim(),
    Publisher: value.Publisher.trim(),
  }
}

function recordsFrom(value: unknown): GameRecord[] {
  if (value === null) return []
  if (Array.isArray(value)) {
    return value.map(normalizeGameRecord).filter((record) => record !== null)
  }
  if (isObject(value)) {
    return Object.values(value)
      .map(normalizeGameRecord)
      .filter((record) => record !== null)
  }

  throw new Error('Firebase sales data must be an array or an object.')
}

export async function fetchSalesFromFirebase(): Promise<GameRecord[]> {
  const snapshot = await get(ref(db, '/'))
  return recordsFrom(snapshot.val() as unknown)
}
