import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
  Button,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addSaved, removeSaved } from '../features/saved/savedSlice.js';

export default function FoodCard({ meal }) {
  const dispatch = useDispatch();
  const savedItems = useSelector((state) => state.saved.items);
  const isSaved = savedItems.some((item) => item.idMeal === meal.idMeal);

  const toggleSave = () => {
    if (isSaved) {
      dispatch(removeSaved(meal.idMeal));
    } else {
      dispatch(addSaved(meal));
    }
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia component="img" height="190" image={meal.strMealThumb} alt={meal.strMeal} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom>
          {meal.strMeal}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" mb={1}>
          <Chip label={meal.strArea || 'Unknown'} size="small" />
          <Chip label={meal.strCategory || 'Recipe'} size="small" />
        </Stack>
        <Typography variant="body2" color="text.secondary" noWrap>
          {meal.strInstructions || 'Tap for recipe details.'}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Button size="small" component={RouterLink} to={`/detail/${meal.idMeal}`}>
          View
        </Button>
        <Button size="small" variant={isSaved ? 'contained' : 'outlined'} onClick={toggleSave}>
          {isSaved ? 'Remove' : 'Save'}
        </Button>
      </CardActions>
    </Card>
  );
}
