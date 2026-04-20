import { useState, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  Grid, 
  Typography, 
  Container, 
  InputAdornment, 
  Paper,
  Fade,
  Skeleton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { getMeals } from '../services/api.js';
import FoodCard from '../components/FoodCard.jsx';

export default function Home() {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMeals();
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  async function fetchMeals() {
    setLoading(true);
    try {
      const data = await getMeals(query || 'chicken');
      setMeals(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ pb: 8 }}>
      {/* Hero Section */}
      <Box 
        sx={{ 
          background: 'linear-gradient(rgba(26, 26, 46, 0.8), rgba(26, 26, 46, 0.9)), url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          mb: 6
        }}
      >
        <Container maxWidth="md">
          <Fade in timeout={1000}>
            <Box>
              <Typography variant="h2" gutterBottom sx={{ fontWeight: 800 }}>
                Discover Your Next <span style={{ color: '#ff4d6d' }}>Favorite Meal</span>
              </Typography>
              <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, fontWeight: 400 }}>
                Explore thousands of recipes from around the globe. Fresh ingredients, simple steps, and amazing taste.
              </Typography>
              <Paper
                elevation={0}
                sx={{
                  p: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: 4,
                  maxWidth: 600,
                  mx: 'auto',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Search for a dish (e.g., Lasagna, Sushi...)"
                  variant="standard"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  InputProps={{
                    disableUnderline: true,
                    startAdornment: (
                      <InputAdornment position="start" sx={{ ml: 2 }}>
                        <SearchIcon color="primary" />
                      </InputAdornment>
                    ),
                    sx: { height: 50, px: 1, fontSize: '1.1rem' }
                  }}
                />
              </Paper>
            </Box>
          </Fade>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            {query ? `Results for "${query}"` : 'Recommended for You'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {meals.length} recipes found
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {loading ? (
            Array.from({ length: 8 }).map((_, idx) => (
              <Grid item xs={12} sm={6} md={3} key={idx}>
                <Skeleton variant="rectangular" height={220} sx={{ borderRadius: 4 }} />
                <Skeleton sx={{ mt: 2 }} />
                <Skeleton width="60%" />
              </Grid>
            ))
          ) : meals.length > 0 ? (
            meals.map((meal) => (
              <Grid item xs={12} sm={6} md={3} key={meal.idMeal}>
                <Fade in timeout={500}>
                  <Box sx={{ height: '100%' }}>
                    <FoodCard meal={meal} />
                  </Box>
                </Fade>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography textAlign="center" color="text.secondary" py={8}>
                No recipes found. Try searching for something else!
              </Typography>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
