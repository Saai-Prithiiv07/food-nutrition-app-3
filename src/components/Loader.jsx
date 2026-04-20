import { Box, CircularProgress, Typography } from '@mui/material';

export default function Loader({ message = 'Loading...' }) {
  return (
    <Box textAlign="center" py={8}>
      <CircularProgress color="primary" />
      <Typography variant="body1" mt={2}>
        {message}
      </Typography>
    </Box>
  );
}
