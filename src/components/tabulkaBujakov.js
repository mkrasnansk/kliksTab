import { DataGrid } from '@mui/x-data-grid';
import React from 'react';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'firstName', headerName: 'First name', width: 130 },
  {
    field: 'count',
    headerName: 'count day',
    width: 150,
    editable: true
  },
  {
    field: 'current',
    headerName: 'caunt current week',
    sortable: false,
    width: 160,
    valueGetter: (params) => params.row.count,
    editable: false
  },
  {
    field: 'last',
    headerName: 'caunt last week',
    sortable: false,
    width: 160,
    valueGetter: (params) => params.row.total
  },
  {
    field: 'total',
    headerName: 'caunt total',
    sortable: false,
    width: 160,
    valueGetter: (params) => params.row.total
  },

];

const rows = JSON.parse(localStorage.getItem('data'))


export const TabulkaBujakov = () => {
  const saveDeviceCell = (params) => {
    console.log('save')
  }

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        onCellEditCommit={saveDeviceCell}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
      />
    </div>
  )
}