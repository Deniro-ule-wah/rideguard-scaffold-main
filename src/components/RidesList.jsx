// src/components/RidesList.jsx
import React, { useState } from "react";
import { useRides } from "../hooks/useRides";

export const RidesList = () => {
  const { rides, loading, error, updateRating } = useRides();
  const [ratingInput, setRatingInput] = useState({});

  if (loading) return <p>Loading rides...</p>;
  if (error) return <p>Error loading rides.</p>;

  return (
    <div>
      <h2>Rides</h2>
      <ul>
        {rides.map((ride) => (
          <li key={ride.id} style={{ marginBottom: "1rem" }}>
            <p>
              <strong>Pickup:</strong> {ride.pickup} <br />
              <strong>Destination:</strong> {ride.destination} <br />
              <strong>Status:</strong> {ride.status} <br />
              <strong>Driver Rating:</strong>{" "}
              {ride.driverRating ?? "Not rated yet"}
            </p>
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rate driver"
              value={ratingInput[ride.id] || ""}
              onChange={(e) =>
                setRatingInput((prev) => ({
                  ...prev,
                  [ride.id]: e.target.value,
                }))
              }
            />
            <button
              onClick={() => {
                updateRating(ride.id, parseFloat(ratingInput[ride.id]));
                setRatingInput((prev) => ({ ...prev, [ride.id]: "" }));
              }}
            >
              Submit Rating
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
