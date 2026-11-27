import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { GameRecord, TableColumn } from '../types/sales'

interface SalesTableProps {
  rows: GameRecord[]
  columns: TableColumn[]
}

function renderCell(row: GameRecord, column: TableColumn) {
  if (column.key === 'Year') return row.Year.slice(0, 4)
  if (column.key === 'Global_Sales') return `$${row.Global_Sales.toFixed(2)}M`
  return String(row[column.key])
}

function SalesTable({ rows, columns }: SalesTableProps) {
  return (
    <Paper elevation={0} sx={{ border: '1px solid #E2E8F0', borderRadius: 3, overflow: 'hidden' }}>
      <Typography sx={{ fontSize: 16, fontWeight: 700, px: 2, pt: 2 }}>Detalle de Ventas</Typography>
      <Typography color="text.secondary" sx={{ fontSize: 11, px: 2, pb: 1.5 }}>
        Top 5 juegos por Global_Sales (millones de USD)
      </Typography>
      <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto', px: 1.5, pb: 1.5 }}>
        <Table size="small" sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: '#F1F4F8' }}>
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  align={column.align ?? 'left'}
                  sx={{ color: '#475569', fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.length ? (
              rows.map((row, index) => (
                <TableRow key={`${row.Rank}-${row.Name}`} sx={{ bgcolor: index % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                  {columns.map((column) => (
                    <TableCell
                      key={column.key}
                      align={column.align ?? 'left'}
                      sx={{ color: '#334155', fontSize: 11, whiteSpace: 'nowrap' }}
                    >
                      {renderCell(row, column)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell align="center" colSpan={columns.length} sx={{ color: 'text.secondary', py: 3 }}>
                  No hay juegos que coincidan con los filtros.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

export default SalesTable
