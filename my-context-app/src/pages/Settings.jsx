import { useState } from "react";
import {
  Box, Typography, Paper, Button,
  TextField, Divider, Switch, FormControlLabel
} from "@mui/material";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";

function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { user, updateUser } = useUser();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [city, setCity] = useState(user.city);

  const handleSave = () => {
    updateUser({ name, email, city });
    alert("Profile save ho gaya! Navbar mein naam change dekho.");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Settings</Typography>

      {/* Theme Section */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>Theme</Typography>
        <Typography>Current: <b>{theme}</b></Typography>
        <FormControlLabel
          control={
            <Switch
              checked={theme === "dark"}
              onChange={toggleTheme}
            />
          }
          label={theme === "dark" ? "Dark Mode" : "Light Mode"}
        />
      </Paper>

      <Divider sx={{ my: 3 }} />

      {/* Profile Edit Section */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Edit Profile</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Changes Navbar mein bhi reflect honge!
        </Typography>

        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          fullWidth
          sx={{ mb: 3 }}
        />

        <Button variant="contained" onClick={handleSave}>
          Save Changes
        </Button>
      </Paper>
    </Box>
  );
}

export default Settings;