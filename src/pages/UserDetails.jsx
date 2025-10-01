import { useNavigate } from "react-router-dom";
import {
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
} from "@mui/material";
import { useUserDetails } from "../hooks/useUserDetails";

function UserDetails() {
  const { user, edit, setEdit, name, setName, email, setEmail, handleUpdate } =
    useUserDetails();
  const navigate = useNavigate();

  if (!user) return <Typography>Loading...</Typography>;
  return (
    <Card sx={{ mt: 4 }}>
      <CardContent>
        {edit ? (
          <>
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
            <Button variant="contained" onClick={handleUpdate} sx={{ mr: 1 }}>
              Save
            </Button>
            <Button variant="outlined" onClick={() => setEdit(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Typography variant="h5">{user.name}</Typography>
            <Typography>Email: {user.email}</Typography>
            {user.phone && <Typography>Phone: {user.phone}</Typography>}
            {user.website && <Typography>Website: {user.website}</Typography>}
            <Typography>Company: {user.company?.name}</Typography>
            {user.address && (
              <Typography>
                Address: {user.address?.street}, {user.address?.city}
              </Typography>
            )}
            <Button
              variant="contained"
              sx={{ mt: 2, mr: 1 }}
              onClick={() => setEdit(true)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              sx={{ mt: 2 }}
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default UserDetails;
