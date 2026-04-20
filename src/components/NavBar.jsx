import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import HomeIcon from '@mui/icons-material/Home';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function NavBar() {
  const savedCount = useSelector((state) => state.saved.items.length);

  return (
    <AppBar position="fixed" color="primary" elevation={6}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box display="flex" alignItems="center" gap={1}>
          <RestaurantMenuIcon fontSize="large" />
          <Box>
            <Typography variant="h6">FoodFacts</Typography>
            <Typography variant="caption" color="inherit">
              Recipes, details & saved meals
            </Typography>
          </Box>
        </Box>

        <Box display="flex" gap={2}>
          <Button component={RouterLink} to="/" color="inherit" startIcon={<HomeIcon />}>
            Home
          </Button>
          <Button component={RouterLink} to="/saved" color="inherit" startIcon={<BookmarkIcon />}>
            <Badge color="secondary" badgeContent={savedCount} showZero>
              Saved
            </Badge>
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
