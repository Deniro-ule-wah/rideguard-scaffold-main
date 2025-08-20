// src/hooks/useRides.js
import { useState, useEffect } from "react";
import axios from "axios";

export const useRides = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRides = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/rides");
      setRides(res.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const updateRating = async (rideId, rating) => {
    try {
      await axios.patch(`http://localhost:4000/rides/${rideId}/rating`, {
        driverRating: rating,
      });
      setRides((prev) =>
        prev.map((ride) =>
          ride.id === rideId ? { ...ride, driverRating: rating } : ride
        )
      );
    } catch (err) {
      setError(err);
    }
  };

  useEffect(() => {
    fetchRides();
  }, []);

  return { rides, loading, error, updateRating, fetchRides };
};
