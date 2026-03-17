import { useState, useEffect } from "react";

const STORAGE_KEY = "booking_app_data";

export const useStore = () => {

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? JSON.parse(saved)
      : {
          staffs: [],
          services: [],
          bookings: [],
          reviews: []
        };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  return { data, setData };
};