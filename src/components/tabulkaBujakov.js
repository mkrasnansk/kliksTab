import { DataGrid } from "@mui/x-data-grid";
import React, { useState } from "react";

const columns = [
	{ field: "id", headerName: "ID", width: 70 },
	{ field: "firstName", headerName: "First name", width: 130 },
	{
		field: "count",
		headerName: "count day",
		width: 150,
		editable: true,
	},
	{
		field: "current",
		headerName: "caunt current week",
		sortable: false,
		width: 160,
		valueGetter: (params) => parseInt(params.row.count) + params.row.currentW,
		editable: false,
	},
	{
		field: "last",
		headerName: "caunt last week",
		sortable: false,
		width: 160,
		valueGetter: (params) => params.row.lastW,
	},
	{
		field: "total",
		headerName: "caunt total",
		sortable: false,
		width: 160,
		valueGetter: (params) => parseInt(params.row.count) + params.row.total,
	},
];

const rows = JSON.parse(localStorage.getItem("data"));

export const TabulkaBujakov = () => {
	const [state, setState] = useState(0);
	const saveDeviceCell = (id, val) => {
		console.log("save");
		let data = localStorage.getItem("data");
		data = JSON.parse(data);

		let edit = data.find((i) => i == id);
		let other = data.filter((i) => i != id);
		console.log(id, "id");
		console.log(val, "val");
		console.log(edit, "edit");
		console.log(other);
		return;
		localStorage.setItem("data", JSON.stringify([{ id: id, firstName: "Miso", count: val, currentW: edit.currentW + val, lastW: 0, total: edit.total + val }, ...other]));
	};

	const handleChange = (params, e) => {
		console.log("change", params);
    console.log(params.value)
    console.log(e)
		saveDeviceCell(params.row.id, params.value);
	};

	return (
		<div style={{ height: 400, width: "100%" }}>
			<DataGrid rows={rows} columns={columns} onCellEditStop={handleChange} />
		</div>
	);
};
