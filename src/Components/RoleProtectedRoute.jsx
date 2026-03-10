import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const RoleProtectedRoute = ({ allowedRoles, children }) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/get-user", {
        withCredentials: true,
      })
      .then((res) => {
        if (
          res.data.authenticated &&
          allowedRoles.includes(res.data.role)
        ) {
          setAuthorized(true);
        } else {
          setAuthorized(false);
        }
        setLoading(false);
      })
      .catch(() => {
        setAuthorized(false);
        setLoading(false);
      });
  }, [allowedRoles]);

  if (loading) return null;

  return authorized ? children : <Navigate to="/login" replace />;
};

export default RoleProtectedRoute;
