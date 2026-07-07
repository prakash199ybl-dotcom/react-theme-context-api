import { Box, Typography, Button, Paper, Divider } from "@mui/material";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";

function Home() {
  const { theme } = useTheme();
  const { user } = useUser();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Home Page</Typography>
      <Typography>Welcome, <b>{user.name}</b>!</Typography>
      <Typography>Current Theme: <b>{theme}</b></Typography>

      <Divider sx={{ my: 3 }} />

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>User Info (from UserContext)</Typography>
        <Typography>Email: {user.email}</Typography>
        <Typography>City: {user.city}</Typography>
        <Typography>Role: {user.role}</Typography>
      </Paper>

      <Box sx={{ display: "flex", gap: 2 }}>
        <Button variant="contained" component={Link} to="/profile">
          Go to Profile
        </Button>
        <Button variant="outlined" component={Link} to="/dashboard">
          Go to Dashboard
        </Button>
      </Box>
    </Box>
  );
}

export default Home;