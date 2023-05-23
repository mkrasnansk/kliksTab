import { Container, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Kalendar } from "./components/calendar";
import { TabulkaBujakov } from "./components/tabulkaBujakov";
import { bujaci } from "./dummy/bujaci";
function App() {
	const [start, setStart] = useState(false);
	const [date, setDate] = useState(new Date());
	const render = () => {
		return (
			<Container maxWidth="lg" sx={{ height: "100vh" }}>
				<Grid container justifyContent="center" alignItems="center" sx={{ height: "100%" }}>
					<Grid item xs="auto">
						<Kalendar />
					</Grid>
					<Grid item xs={12}>
						<TabulkaBujakov />
					</Grid>
				</Grid>
			</Container>
		);
	};
	useEffect(() => {
		setTimeout(() => {
			if (localStorage.getItem("data")) {
				setStart(true);
				return;
			} else {
				localStorage.setItem("data", JSON.stringify(bujaci));
			}
			setStart(true);
		}, 1000);
	}, []);

	return start ? render() : null;
}

export default App;
