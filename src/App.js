import React, { useEffect } from 'react'
import { TabulkaBujakov } from "./components/tabulkaBujakov";
import { Container, Grid } from '@mui/material'
function App() {
  useEffect(() => {
    if(localStorage.getItem('data')) return
    localStorage.setItem('data', JSON.stringify(
      [
        { id: 1, firstName: 'Miso', count: 60, total: 340 },
        { id: 2, firstName: 'Julo', count: 44, total: 236 },
        { id: 3, firstName: 'Rado', count: 0, total: 214 },
        { id: 4, firstName: 'Lubo', count: 60, total: 195 },
      ]
    ))
  }, [])

  return (
    <Container maxWidth='lg' sx={{ height: '100vh' }}>
      <Grid container justifyContent='center' alignItems='center' sx={{ height: '100%' }}>
        <Grid item xs={12}>
          <TabulkaBujakov />
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;
