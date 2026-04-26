import { Box, Button, Typography } from "@mui/material";
import AddRecipe from "../../components/AddRecipe";
import { useNavigate } from "react-router-dom";

export const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      border: '1px solid #ccc', borderRadius: '4px', padding: '16px',
    }}>
      <Typography variant="h2" gutterBottom>
        Quick Actions
      </Typography>
      <Box 
        sx={{
          display: 'flex',
          gap: {
            xs: 1,
            md: 2,
          },
        }}
      >
        <AddRecipe />
        <Button variant="contained" color="primary"
          onClick={() => navigate('/meal-plan')}
        >
          <Typography>Plan week</Typography>
        </Button>
        <Button variant="contained" color="primary"
          onClick={() => navigate('/shopping-list')}
        >
          <Typography>Shopping</Typography>
        </Button>
      </Box>
    </Box>
  )
}
