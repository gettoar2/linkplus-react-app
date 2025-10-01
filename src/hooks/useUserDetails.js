import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../usersSlice";
export const useUserDetails = () => {
  const { id } = useParams();
  const users = useSelector((state) => state.users.list);
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    const localUser = users.find((u) => String(u.id) === String(id));
    if (localUser) {
      setUser(localUser);
      setName(localUser.name);
      setEmail(localUser.email);
    } else {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => res.json())
        .then((data) => setUser(data));
    }
  }, [id, users]);

  const handleUpdate = () => {
    dispatch(updateUser({ ...user, name, email }));
    setEdit(false);
  };

  return {
    user,
    edit,
    setEdit,
    name,
    setName,
    email,
    setEmail,
    handleUpdate,
  };
};
