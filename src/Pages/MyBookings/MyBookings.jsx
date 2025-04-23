import React, { useEffect, useState } from "react";
import BookingCard from "./BookingCard";
import NoBookingCard from "./NoBookingCard";
import { useLocation } from "react-router";

const MyBookings = () => {
  const location = useLocation();
  const [bookedLawyers, setBookedLawyers] = useState([]);
  const [noBookings, setBookings] = useState(false);

  useEffect(() => {
    const getBookings = async () => {
      const getId = JSON.parse(localStorage.getItem("appointments")) || [];

      if (getId.length === 0) {
        setBookings(true);
        setBookedLawyers([]);
        return;
      } else {
        setBookings(false);
      }

      const allLawyers = await fetch("/lawData.json").then((res) => res.json());
      const filterId = allLawyers.filter((lawyer) => getId.includes(lawyer.id));
      setBookedLawyers(filterId);
    };
    getBookings();
  }, [location.pathname]);
  return (
    <div>
      {noBookings ? (
        <NoBookingCard />
      ) : (
        <div className="my-3 md:my-8 w-11/12 mx-auto">
          <h1 className="text-center font-extrabold text-3xl my-2 md:my-4">
            My Today Appointments
          </h1>
          <p className="text-gray-500 max-w-3xl text-center mx-auto">
            "You're booking an appointment with a verified and experienced
            lawyer. Our platform connects you with professionals across various
            legal specialties — when you need them, where you need them."
          </p>
          <div className="grid gap-4 md:gap-8 md:mt-14 ">
            {bookedLawyers.map((lawyer) => (
              <BookingCard key={lawyer.id} lawyer={lawyer}></BookingCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
