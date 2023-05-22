import React, { useEffect, useState } from "react";
import { TabulkaBujakov } from "./components/tabulkaBujakov";
import { Container, Grid } from "@mui/material";
function App() {
	const [start, setStart] = useState(false);
	const render = () => {
		return (
			<Container maxWidth="lg" sx={{ height: "100vh" }}>
				<Grid container justifyContent="center" alignItems="center" sx={{ height: "100%" }}>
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
				localStorage.setItem(
					"data",
					JSON.stringify([
						{ id: 1, firstName: "Miso", count: 60, currentW: 0, lastW: 0, total: 340 },
						{ id: 2, firstName: "Julo", count: 44, currentW: 0, lastW: 0, total: 236 },
						{ id: 3, firstName: "Rado", count: 0, currentW: 0, lastW: 0, total: 214 },
						{ id: 4, firstName: "Lubo", count: 60, currentW: 0, lastW: 0, total: 195 },
					]),
				);
			}
			setStart(true);
		}, 1000);
	}, []);

	return start ? render() : null;
}

export default App;
