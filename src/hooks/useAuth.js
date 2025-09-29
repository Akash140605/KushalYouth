// src/hooks/useAuth.js
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setUser, clearUser } from "../redux/authSlice";

const useAuth = () => {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(
          `https://kushal-backend-y-production.up.railway.app/api/v1/user/verify`,
          { withCredentials: true }
        );

        if (res.data.success) {
          // backend se sirf true aata hai
          dispatch(setUser({ authenticated: true }));
        } else {
          dispatch(clearUser());
        }
      } catch (err) {
        console.log("Auth check failed:", err);
        dispatch(clearUser());
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [dispatch]);

  return { loading };
};

export default useAuth;