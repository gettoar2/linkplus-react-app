import {
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
import { useAddUser } from "../hooks/useAddUser";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const { name, email, error, setName, setEmail, handleSubmit } = useAddUser();
  const navigate = useNavigate();

  const handleUserSubmit = (e) => {
    handleSubmit(e);
  };
  return (
    <Card sx={{ mt: 4 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Add New User
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {error && <Typography color="error">{error}</Typography>}
          <Button
            // type="submit"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
            onClick={handleUserSubmit}
          >
            Add User
          </Button>
        </form>
        <Button variant="outlined" sx={{ mt: 2 }} onClick={() => navigate("/")}>
          Cancel
        </Button>
      </CardContent>
    </Card>
  );
}

export default AddUser;
