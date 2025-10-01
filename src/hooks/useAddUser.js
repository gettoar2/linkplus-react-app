import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../usersSlice";
export const useAddUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      setError("Name and Email are required");
      return;
    }
    dispatch(addUser({ name, email, company: { name: "Local User" } }));
    navigate("/");
  };

  return {
    name,
    email,
    error,
    setName,
    setEmail,
    handleSubmit,
  };
};
