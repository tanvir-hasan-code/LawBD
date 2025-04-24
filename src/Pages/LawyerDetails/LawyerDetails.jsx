import React, { useEffect, useState } from "react";
import { FaStarHalfStroke } from "react-icons/fa6";
import { Navigate, useNavigate, useParams } from "react-router";
import { toast, ToastContainer } from "react-toastify";

const LawyerDetails = () => {
  const navigat = useNavigate();
  const { id } = useParams();
  const [lawyer, setLawyer] = useState(null);
  const [Loading, setLoading] = useState(true);
  const [Data , setData] = useState([])

  fetch("/lawData.json").then((res) => res.json()).then(data => setData(data));

  useEffect(() => {
    const fetchLawyerDetails = async () => {
      try {
        const data = await fetch("/lawData.json").then((res) => res.json());
        const selectLawyer = data.find((lawyer) => lawyer.id === parseInt(id));
        setLawyer(selectLawyer);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    fetchLawyerDetails();
  }, [id]);
  if (!Loading && (isNaN(Number(id)) || !Data.some(lawyer => lawyer.id === parseInt(id)))) {
    return <Navigate to="/id-error" replace />;
  }
  if (Loading) return <span className="loading loading-bars loading-xl flex mx-auto my-48"></span>;

  const handleBookAppointment = () => {
    const existing = JSON.parse(localStorage.getItem("appointments")) || [];
    if (existing.includes(lawyer.id)) {
      toast.error('Appointment already Booked')
      return;
    }
    const updating = [...existing, lawyer.id];
    localStorage.setItem("appointments", JSON.stringify(updating));
    const notify = () => toast('Appointment Booking Successfully');
    <div className="grid place-items-center h-dvh bg-zinc-900/15">
      {
        notify()
      }
    </div>

setTimeout(() => {
  navigat("/my-bookings");
}, 1000);
  };

  return (
    <div className="w-11/12 mx-auto">
      <div className="md:my-5  bg-base-300 p-5 rounded-2xl border">
        <h1 className="md:text-3xl text-xl font-bold text-center my-2 md:my-3">
          Lawyer's Profile Details
        </h1>
        <p className="max-w-4xl text-xs md:text-[14px] text-center mx-auto text-gray-400">
          A registered and experienced legal professional with a strong
          background in various areas of law, including criminal, civil, family,
          and corporate matters. I am dedicated to providing accurate legal
          advice and representation tailored to each client’s unique situation.
        </p>
      </div>
      <div className="md:flex gap-3 border rounded-2xl p-2 items-center bg-base-200 my-3 md:my-5">
        <img
          className="h-[300px] w-[300px] object-cover rounded-2xl"
          src={lawyer["image"]}
          alt="Lawyer-Image"
        />
        <div className="flex flex-col space-y-4">
          <span className="flex gap-1 flex-col md:flex-row">
            <p className="bg-green-100 px-3 rounded-full text-green-500 text-center grid items-center">
              {lawyer["status"]}
            </p>
            <p className="bg-blue-100 px-3 rounded-full text-blue-500 text-center">
              {lawyer["experience"]}
            </p>
          </span>
          <h1 className="text-3xl font-bold mt-2">
            {lawyer["name"]}{" "}
            <small className="font-normal text-xs text-green-600">
              {lawyer["education"]}
            </small>
          </h1>
          <span className="flex gap-10">
            <h5 className="text-gray-500">{lawyer["specialty"]}</h5>
            <p className="text-gray-400">Ⓡ License No: {lawyer["license"]}</p>
          </span>
          <h4 className="font-bold flex gap-3">
            Availability:{" "}
            {lawyer["available_days"].map((day) => (
              <p className=" font-normal bg-orange-200 border border-orange-700 px-3 rounded-full text-orange-600">
                {day}
              </p>
            ))}{" "}
          </h4>
          <h4 className="font-bold flex  gap-3">
            Languages:{" "}
            {lawyer["languages"].map((lang) => (
              <p className="font-normal bg-green-200 border border-green-700 text-green-700 px-3 rounded-full">
                {lang}
              </p>
            ))}
          </h4>
          <div className="flex gap-10">
            <p className="flex items-center">
              Rating: {lawyer["rating"]} <FaStarHalfStroke />
            </p>
            <p>Reviews Count: {lawyer["reviews_count"]}</p>
            <p>Cases Handled: {lawyer["cases_handled"]}</p>
          </div>
          <h4 className="font-bold flex items-center gap-3">
            Consultation Fee:{" "}
            <span className="font-bold text-xl text-green-600">
              {lawyer["consultation_fee"]} TAKA
            </span>
          </h4>
        </div>
      </div>
      <div className="bg-base-300 border rounded-2xl px-10 my-8">
        <h1 className="border-b text-center py-8 text-3xl font-bold  border-dashed">
          Book an Appointment
        </h1>
        <div className="flex justify-between border-b my-5 border-dashed pb-5 ">
          <h1 className="font-bold text-xl">Availability</h1>
          <p className="bg-green-200 px-5 rounded-full flex items-center">
            Lawyer Available Today
          </p>
        </div>
        <p className="text-sm text-center bg-orange-200 rounded-full p-2 max-w-5xl mx-auto">
          <span className="text-2xl">⚠️</span> Due to high patient volume, we
          are currently accepting appointments for today only. We appreciate
          your understanding and cooperation.
        </p>
        <button
          onClick={handleBookAppointment}
          className="btn w-full btn-success my-5 rounded-full text-xl text-white"
        >
          Book Appointment Now
        </button>
      </div>
      <ToastContainer position="top-right"/>
    </div>
  );
};

export default LawyerDetails;
