export const columns = [
	{ field: "id", headerName: "ID", width: 70 },
	{ field: "firstName", headerName: "First name", width: 130 },
	{
		field: "count",
		headerName: "count day",
		width: 150,
		editable: true,
		sortable: false,
	},
	{
		field: "current",
		headerName: " current week",
		sortable: false,
		width: 160,
		valueGetter: (params) => params.row.currentW,
		editable: false,
	},
	{
		field: "last",
		headerName: " last week",
		sortable: false,
		width: 160,
		valueGetter: (params) => params.row.lastW,
	},
	{
		field: "total",
		headerName: " total",
		sortable: false,
		width: 160,
		valueGetter: (params) => params.row.total,
	},
];
