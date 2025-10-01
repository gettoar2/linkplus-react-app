import { useEffect, useState, useMemo } from "react";
import {
  TextField,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Stack,
} from "@mui/material";
import { styled } from "@mui/material/styles";
// Fancy animated card
const AnimatedCard = styled(Card)(() => ({
  cursor: "pointer",
  transition: "transform 0.25s cubic-bezier(.4,2,.6,1), box-shadow 0.25s",
  boxShadow: "0 2px 16px 0 rgba(60,72,100,0.10)",
  borderRadius: 18,
  background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)",
  "&:hover": {
    transform: "translateY(-6px) scale(1.03)",
    boxShadow: "0 8px 32px 0 rgba(60,72,100,0.18)",
  },
}));

const AnimatedButton = styled(Button)(() => ({
  transition: "all 0.2s cubic-bezier(.4,2,.6,1)",
  borderRadius: 8,
  fontWeight: 600,
  letterSpacing: 0.5,
  "&:hover": {
    transform: "scale(1.08)",
    boxShadow: "0 2px 8px 0 rgba(60,72,100,0.10)",
  },
}));
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers, deleteUser } from "../usersSlice";

function UserList() {
  const dispatch = useDispatch();
  const { list: users, loading } = useSelector((state) => state.users);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  const navigate = useNavigate();

  useEffect(() => {
    if (users.length === 0) dispatch(fetchUsers());
  }, [dispatch, users.length]);

  const filteredUsers = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return users.filter((user) => {
      const name = user.name?.toLowerCase() ?? "";
      const email = user.email?.toLowerCase() ?? "";
      return name.includes(searchTerm) || email.includes(searchTerm);
    });
  }, [users, search]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }
      return a.email.localeCompare(b.email);
    });
  }, [filteredUsers, sort]);

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        User Management
      </Typography>
      <TextField
        label="Search by name or email"
        variant="outlined"
        fullWidth
        margin="normal"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <FormControl sx={{ minWidth: 120, mb: 2 }}>
        <InputLabel>Sort By</InputLabel>
        <Select
          value={sort}
          label="Sort By"
          onChange={(e) => setSort(e.target.value)}
        >
          <MenuItem value="name">Name</MenuItem>
          <MenuItem value="email">Email</MenuItem>
        </Select>
      </FormControl>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate("/add")}
        sx={{ mb: 2, ml: 2 }}
      >
        Add New User
      </Button>
      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={2}>
          {sortedUsers.map((user) => (
            <Grid key={user.id}>
              <AnimatedCard>
                <CardContent onClick={() => navigate(`/user/${user.id}`)}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#3730a3", mb: 0.5 }}
                  >
                    {user.name}
                  </Typography>
                  <Typography color="textSecondary" sx={{ fontSize: 15 }}>
                    {user.email}
                  </Typography>
                  <Typography color="textSecondary" sx={{ fontSize: 14 }}>
                    {user.company?.name}
                  </Typography>
                </CardContent>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ p: 1, justifyContent: "center" }}
                >
                  <AnimatedButton
                    size="small"
                    color="primary"
                    onClick={() => navigate(`/user/${user.id}`)}
                  >
                    Edit
                  </AnimatedButton>
                  <AnimatedButton
                    size="small"
                    color="error"
                    onClick={() => dispatch(deleteUser(user.id))}
                  >
                    Delete
                  </AnimatedButton>
                </Stack>
              </AnimatedCard>
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
}

export default UserList;
