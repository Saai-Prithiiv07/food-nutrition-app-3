import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
  Paper,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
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
    return <Loader message="Loading recipe details..." />;
  }

  if (error) {
    return (
      <Typography color="error" textAlign="center" mt={4}>
        {error}
      </Typography>
    );
  }

  return (
    <Box>
      <Button component={RouterLink} to="/" startIcon={<ArrowBackIcon />} sx={{ mb: 3 }}>
        Back to search
      </Button>

      <Card>
        <CardMedia component="img" height="420" image={meal.strMealThumb} alt={meal.strMeal} />
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {meal.strMeal}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
            <Chip label={meal.strArea || 'Unknown'} />
            <Chip label={meal.strCategory || 'Recipe'} />
          </Stack>
          <Typography variant="h6" mb={1}>
            Ingredients
          </Typography>
          <Paper sx={{ p: 2, mb: 3 }}>
            <Typography component="div" variant="body2" color="text.secondary">
              {Array.from({ length: 20 })
                .map((_, index) => index + 1)
                .map((num) => {
                  const ingredient = meal[`strIngredient${num}`];
                  const measure = meal[`strMeasure${num}`];
                  return ingredient ? `${ingredient} - ${measure}` : null;
                })
                .filter(Boolean)
                .map((item, idx) => (
                  <Typography key={idx}>&#8226; {item}</Typography>
                ))}
            </Typography>
          </Paper>

          <Typography variant="h6" mb={1}>
            Instructions
          </Typography>
          <Typography variant="body1" whiteSpace="pre-line" sx={{ mb: 2 }}>
            {meal.strInstructions}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
