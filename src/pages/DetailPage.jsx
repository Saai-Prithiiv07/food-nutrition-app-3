import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Grid,
  Typography,
  Chip,
  Stack,
  Paper,
  Divider,
  Container,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import TimerIcon from '@mui/icons-material/Timer';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import PublicIcon from '@mui/icons-material/Public';
import { getMealDetail } from '../services/api.js';
import Loader from '../components/Loader.jsx';
import { Link as RouterLink } from 'react-router-dom';

export default function DetailPage() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDetail() {
      setLoading(true);
      setError('');
      try {
        const data = await getMealDetail(id);
        if (!data) {
          setError('Meal details could not be loaded.');
        } else {
          setMeal(data);
        }
      } catch (err) {
        setError('Unable to load meal details at this time.');
      } finally {
        setLoading(false);
      }
    }

    loadDetail();
  }, [id]);

  if (loading) {
    return <Loader message="Preparing your recipe..." />;
  }

  if (error) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" color="error" gutterBottom>
          Oops!
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          {error}
        </Typography>
        <Button component={RouterLink} to="/" variant="contained">
          Back to Home
        </Button>
      </Container>
    );
  }

  const ingredients = Array.from({ length: 20 })
    .map((_, index) => index + 1)
    .map((num) => {
      const ingredient = meal[`strIngredient${num}`];
      const measure = meal[`strMeasure${num}`];
      return ingredient ? { ingredient, measure } : null;
    })
    .filter(Boolean);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button 
        component={RouterLink} 
        to="/" 
        startIcon={<ArrowBackIcon />} 
        sx={{ mb: 4, fontWeight: 600 }}
      >
        Back to Explorer
      </Button>

      <Grid container spacing={6}>
        <Grid item xs={12} md={6}>
          <Box 
            sx={{ 
              borderRadius: 6, 
              overflow: 'hidden', 
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              position: 'sticky',
              top: 100
            }}
          >
            <img 
              src={meal.strMealThumb} 
              alt={meal.strMeal} 
              style={{ width: '100%', height: 'auto', display: 'block' }} 
            />
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, color: 'text.primary' }}>
            {meal.strMeal}
          </Typography>
          
          <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
            <Chip icon={<PublicIcon />} label={meal.strArea} variant="outlined" />
            <Chip icon={<RestaurantIcon />} label={meal.strCategory} variant="outlined" color="primary" />
            <Chip icon={<TimerIcon />} label="30-45 min" variant="outlined" />
          </Stack>

          <Divider sx={{ mb: 4 }} />

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Ingredients
          </Typography>
          <Paper elevation={0} sx={{ p: 3, bgcolor: 'rgba(255, 77, 109, 0.03)', borderRadius: 4, mb: 4 }}>
            <Grid container spacing={1}>
              {ingredients.map((item, idx) => (
                <Grid item xs={12} sm={6} key={idx}>
                  <List dense disablePadding>
                    <ListItem disableGutters>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary={item.ingredient} 
                        secondary={item.measure} 
                        primaryTypographyProps={{ fontWeight: 600 }}
                      />
                    </ListItem>
                  </List>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Instructions
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
            {meal.strInstructions}
          </Typography>

          {meal.strYoutube && (
            <Box sx={{ mt: 6 }}>
              <Button 
                variant="contained" 
                color="secondary" 
                href={meal.strYoutube} 
                target="_blank"
                fullWidth
                size="large"
                sx={{ py: 2 }}
              >
                Watch Video Tutorial
              </Button>
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
