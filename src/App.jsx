import { Container, CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from './theme/theme.js';
import AppRoutes from './routes/AppRoutes.jsx';
import NavBar from './components/NavBar.jsx';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NavBar />
      <Container sx={{ mt: 10, mb: 4 }}>
        <AppRoutes />
      </Container>
    </ThemeProvider>
  );
}
