import { useSelector } from 'react-redux';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Button, 
  Stack 
} from '@mui/material';
import FoodCard from '../components/FoodCard.jsx';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { Link as RouterLink } from 'react-router-dom';

export default function SavedPage() {
  const savedItems = useSelector((state) => state.saved.items);

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 6 }}>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
            Saved <span style={{ color: '#ff4d6d' }}>Recipes</span>
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your personal collection of culinary inspirations.
          </Typography>
        </Box>
        <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700 }}>
          {savedItems.length} Items
        </Typography>
      </Stack>

      {savedItems.length === 0 ? (
        <Box 
          sx={{ 
            textAlign: 'center', 
            py: 12, 
            px: 4,
            borderRadius: 8,
            border: '2px dashed',
            borderColor: 'divider',
            bgcolor: 'rgba(0,0,0,0.01)'
          }}
        >
          <BookmarkBorderIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
            Your collection is empty
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
            Browse our explorer and save your favorite recipes to see them here for easy access later.
          </Typography>
          <Button 
            variant="contained" 
            component={RouterLink} 
            to="/"
            size="large"
          >
            Start Exploring
          </Button>
        </Box>
      ) : (
        <Grid container spacing={4}>
          {savedItems.map((meal) => (
            <Grid item xs={12} sm={6} md={3} key={meal.idMeal}>
              <FoodCard meal={meal} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
