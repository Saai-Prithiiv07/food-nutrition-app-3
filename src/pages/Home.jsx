import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { searchMeals } from '../services/api.js';
import FoodCard from '../components/FoodCard.jsx';
import Loader from '../components/Loader.jsx';

export default function Home() {
  const [query, setQuery] = useState('chicken');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const theme = useTheme();

  useEffect(() => {
    fetchMeals('chicken');
  }, []);

  async function fetchMeals(searchTerm) {
    setLoading(true);
    setError('');
    try {
      const results = await searchMeals(searchTerm);
      setMeals(results);
      if (!results.length) {
        setError('No recipes found. Try another ingredient or dish name.');
      }
    } catch (err) {
      setError('Unable to load recipes at the moment.');
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (event) => {
    event.preventDefault();
    fetchMeals(query);
  };

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 4, bgcolor: theme.palette.background.paper }}>
        <Typography variant="h4" gutterBottom>
          Discover recipes with FoodFacts
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={3}>
          Search for meals, view details, and save favorites for later.
        </Typography>
        <Box component="form" onSubmit={handleSearch} display="flex" gap={2} flexWrap="wrap">
          <TextField
            label="Search meals"
            placeholder="Enter recipe name or ingredient"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            sx={{ flexGrow: 1, minWidth: 240 }}
          />
          <Button type="submit" variant="contained">
            Search
          </Button>
        </Box>
      </Paper>

      {loading ? (
        <Loader message="Searching recipes..." />
      ) : error ? (
        <Typography color="error" textAlign="center">
          {error}
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {meals.map((meal) => (
            <Grid item key={meal.idMeal} xs={12} sm={6} md={4}>
              <FoodCard meal={meal} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
