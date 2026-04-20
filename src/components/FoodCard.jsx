import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  Box, 
  IconButton, 
  Chip,
  Stack
} from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSave } from '../features/saved/savedSlice.js';
import { Link as RouterLink } from 'react-router-dom';

export default function FoodCard({ meal }) {
  const dispatch = useDispatch();
  const isSaved = useSelector((state) => 
    state.saved.items.some((item) => item.idMeal === meal.idMeal)
  );

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="220"
          image={meal.strMealThumb}
          alt={meal.strMeal}
          sx={{ objectFit: 'cover' }}
        />
        <IconButton
          onClick={() => dispatch(toggleSave(meal))}
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(4px)',
            '&:hover': { backgroundColor: '#ffffff' },
            color: isSaved ? 'primary.main' : 'text.secondary'
          }}
        >
          {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        </IconButton>
        {meal.strCategory && (
          <Chip 
            label={meal.strCategory}
            size="small"
            sx={{
              position: 'absolute',
              bottom: 12,
              left: 12,
              backgroundColor: 'primary.main',
              color: 'white',
              fontWeight: 600,
              fontSize: '0.7rem'
            }}
          />
        )}
      </Box>
      <CardContent sx={{ flexGrow: 1, pt: 2 }}>
        <Typography variant="h6" component="h2" gutterBottom sx={{ fontSize: '1.1rem', fontWeight: 700 }}>
          {meal.strMeal}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1, mb: 2 }}>
           <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            Origin: {meal.strArea || 'Global'}
           </Typography>
        </Stack>
        <Button
          fullWidth
          variant="outlined"
          component={RouterLink}
          to={`/meal/${meal.idMeal}`}
          endIcon={<OpenInNewIcon />}
          sx={{ 
            mt: 'auto',
            borderRadius: 2,
            borderColor: 'primary.light',
            '&:hover': {
              borderColor: 'primary.main',
              backgroundColor: 'rgba(255, 77, 109, 0.04)'
            }
          }}
        >
          View Recipe
        </Button>
      </CardContent>
    </Card>
  );
}
