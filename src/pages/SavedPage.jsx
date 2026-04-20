import { Grid, Typography, Box } from '@mui/material';
import { useSelector } from 'react-redux';
import FoodCard from '../components/FoodCard.jsx';

export default function SavedPage() {
  const savedMeals = useSelector((state) => state.saved.items);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Saved Recipes
      </Typography>
      {savedMeals.length === 0 ? (
        <Typography variant="body1" color="text.secondary">
          You have no saved recipes yet. Save meals from the home page to keep them here.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {savedMeals.map((meal) => (
            <Grid item key={meal.idMeal} xs={12} sm={6} md={4}>
              <FoodCard meal={meal} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
