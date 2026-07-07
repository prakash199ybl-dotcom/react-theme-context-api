import { AppBar, Toolbar, Typography, Button, IconButton, Box } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();

  return (
    <AppBar position="static">
      <Toolbar>
        {/* Left - Nav Links */}
        <Box sx={{ display: "flex", gap: 2, flexGrow: 1 }}>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/profile">Profile</Button>
          <Button color="inherit" component={Link} to="/dashboard">Dashboard</Button>
          <Button color="inherit" component={Link} to="/settings">Settings</Button>
        </Box>

        {/* Right - Username + Toggle */}
        <Typography sx={{ mr: 2 }}>👤 {user.name}</Typography>
        <IconButton color="inherit" onClick={toggleTheme}>
          {theme === "light" ? <Brightness4 /> : <Brightness7 />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;