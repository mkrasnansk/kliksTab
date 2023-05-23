import { Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export const Kalendar = () => {
	const [value, setValue] = useState(new Date());
	const [dayText, setDayText] = useState();
	const handleClickDay = (e) => {
		console.log(e);
		setValue(e);
		const year = e.getFullYear();
		const month = e.getMonth() + 1;
		const day = e.getDate();
		const withSlashes = [year, month, day].join("/");
		console.log(withSlashes);

		const getBujaks = JSON.parse(localStorage.getItem("storeDays"));
		let textObj = getBujaks.find((i) => i.dayStore === withSlashes);
		console.log(textObj);
		setDayText(textObj);
	};

	return (
		<Grid container>
			<Grid item xs={12}>
				<Calendar onChange={handleClickDay} value={value} />
			</Grid>
			<Grid item xs={12}>
				{dayText && dayText.data.map((item, idx) => {
					return (
						<div key={idx}>
							<Typography variant="p">
								{item.firstName} : {item.count}
							</Typography>
						</div>
					);
				})}
			</Grid>
		</Grid>
	);
};
