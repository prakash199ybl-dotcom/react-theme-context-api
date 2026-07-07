import { Box, Typography, Paper, Grid, Divider } from "@mui/material";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";

function Dashboard() {
  const { theme } = useTheme();
  const { user } = useUser();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Typography>Logged in as: <b>{user.name}</b></Typography>
      <Typography>Active theme: <b>{theme}</b></Typography>

      <Divider sx={{ my: 3 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>User Stats</Typography>
            <Typography>👤 Name: {user.name}</Typography>
            <Typography>📧 Email: {user.email}</Typography>
            <Typography>🏙️ City: {user.city}</Typography>
            <Typography>💼 Role: {user.role}</Typography>
            <Typography>🎂 Age: {user.age}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Recent Activity</Typography>
            <Typography>✅ Profile updated</Typography>
            <Typography>✅ Theme toggled</Typography>
            <Typography>✅ Dashboard visited</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;