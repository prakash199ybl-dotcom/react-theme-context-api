import { Box, Typography, Paper, Button, Divider, Chip } from "@mui/material";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";

// Deeply nested - koi prop nahi mila
function UserCard() {
  const { user } = useUser();

  return (
    <Paper elevation={2} sx={{ p: 2, mt: 2, border: "1px dashed gray" }}>
      <Typography variant="subtitle1" color="primary" gutterBottom>
        📦 UserCard — Deeply Nested Component
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Koi prop pass nahi hua — seedha UserContext se data aa raha hai!
      </Typography>
      <Divider sx={{ my: 1 }} />
      <Typography>Name: {user.name}</Typography>
      <Typography>Email: {user.email}</Typography>
      <Typography>Bio: {user.bio}</Typography>
    </Paper>
  );
}

function ProfileContent() {
  return (
    <Box>
      <Typography color="text.secondary">ProfileContent component</Typography>
      <UserCard />
    </Box>
  );
}

function Profile() {
  const { user, updateUser } = useUser();

  const handleEditBio = () => {
    const newBio = prompt("Naya bio likho:", user.bio);
    if (newBio) updateUser({ bio: newBio });
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Profile Page</Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6">{user.name}</Typography>
        <Chip label={user.role} color="primary" size="small" sx={{ mb: 1 }} />
        <Typography>{user.bio}</Typography>
        <Button
          variant="outlined"
          sx={{ mt: 2 }}
          onClick={handleEditBio}
        >
          Edit Bio
        </Button>
      </Paper>

      <Typography variant="h6" gutterBottom>Deeply Nested Demo</Typography>
      <ProfileContent />
    </Box>
  );
}

export default Profile;