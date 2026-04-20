import { AppBar, Badge, Box, Button, Toolbar, Typography, Container } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import HomeIcon from '@mui/icons-material/Home';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function NavBar() {
  const savedCount = useSelector((state) => state.saved.items.length);

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          <Box 
            component={RouterLink} 
            to="/" 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5, 
              textDecoration: 'none', 
              color: 'primary.main',
              '&:hover': { opacity: 0.8 }
            }}
          >
            <Box 
              sx={{ 
                p: 1, 
                borderRadius: 2, 
                background: 'linear-gradient(45deg, #ff4d6d 30%, #ff758f 90%)',
                display: 'flex',
                color: 'white'
              }}
            >
              <RestaurantMenuIcon fontSize="medium" />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ lineHeight: 1.2, color: 'text.primary' }}>
                FoodFacts
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                Premium Recipes
              </Typography>
            </Box>
          </Box>

          <Box display="flex" gap={2}>
            <Button 
              component={RouterLink} 
              to="/" 
              color="inherit" 
              startIcon={<HomeIcon />}
              sx={{ color: 'text.primary' }}
            >
              Home
            </Button>
            <Button 
              component={RouterLink} 
              to="/saved" 
              variant="contained"
              startIcon={<BookmarkIcon />}
            >
              <Badge color="white" badgeContent={savedCount} showZero>
                Saved
              </Badge>
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
