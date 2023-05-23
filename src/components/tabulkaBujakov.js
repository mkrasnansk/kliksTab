import { DataGrid } from "@mui/x-data-grid";
import React, { useState } from "react";
import { columns } from "../dummy/columns";

export const TabulkaBujakov = (props) => {
	const [rows, setRows] = useState(JSON.parse(localStorage.getItem("data")));
	const [oneEditPerDay, setOneEditPerDay] = useState(new Date());
	const saveDeviceCell = (params, val) => {
		const year = oneEditPerDay.getFullYear();
		const month = oneEditPerDay.getMonth() + 1;
		const day = oneEditPerDay.getDate();
		const withSlashes = [year, month, day].join("/");

		let pVal = parseInt(val);
		let data = localStorage.getItem("data");
		data = JSON.parse(data);

		let edit = data.find((i) => i.id === params.row.id);
		let other = data.filter((i) => i.id !== params.row.id);
		if (edit.dateEdit !== withSlashes) {
			edit.count = pVal ? pVal : 0;
			edit.dateEdit = withSlashes;
			edit.currentW += pVal ? pVal : 0;
			edit.total += pVal ? pVal : 0;
			let dataEdit = [edit, ...other];
			dataEdit.sort((a, b) => a.id - b.id);
			setRows(dataEdit);
			localStorage.setItem("data", JSON.stringify(dataEdit));

			let arrToStoreDay = [{ dayStore: withSlashes, data: dataEdit }];
			if (localStorage.getItem("storeDays")) {
				let store = JSON.parse(localStorage.getItem("storeDays"));
				let updateStorage = store.map((i) => {
					if (i.dayStore === withSlashes) {
						console.log(i.dayStore);
						i.data = dataEdit;
					}
					return i;
				});
				localStorage.setItem("storeDays", JSON.stringify(updateStorage));
			} else {
				localStorage.setItem("storeDays", JSON.stringify(arrToStoreDay));
			}
		}
	};

	const handleChange = (params, e) => {
		console.log("change", params);
		saveDeviceCell(params, e.target.value);
	};

	return (
		<div style={{ height: 400, width: "100%" }}>
			<DataGrid rows={rows} columns={columns} onCellEditStop={handleChange} />
		</div>
	);
};
