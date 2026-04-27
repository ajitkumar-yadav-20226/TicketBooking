import { useEffect, useState } from "react";
import API from "../api";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings");
      setBookings(res.data);
    } catch (error) {
      alert("Failed to fetch bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-600 text-white">

      {/* 🔵 Header */}
      <div className="text-center pt-20 px-4">
        <h1 className="text-4xl font-bold">🎟️ My Bookings</h1>
        <p className="text-gray-200 mt-2">
          All your journeys in one place
        </p>
      </div>

      {/* 🎟️ Booking List */}
      <div className="max-w-5xl mx-auto mt-10 px-4 pb-20">

        {bookings.length === 0 ? (
          <div className="text-center mt-16">
            <p className="text-lg text-gray-200">
              No bookings yet 😔
            </p>
            <p className="text-sm text-gray-300 mt-2">
              Start your journey by booking a ticket 🚀
            </p>
          </div>
        ) : (
          <div className="space-y-4">

            {bookings.map((booking, index) => (
              <div
                key={index}
                className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-lg p-5 flex flex-col md:flex-row justify-between items-center hover:scale-[1.02] transition"
              >
                {/* Route Info */}
                <div>
                  <p className="text-lg font-semibold">
                    {booking.from} → {booking.to}
                  </p>
                  <p className="text-sm text-gray-200">
                    {booking.date}
                  </p>
                </div>

                {/* Passenger */}
                <div className="text-center mt-3 md:mt-0">
                  <p className="text-sm text-gray-300">Passenger</p>
                  <p className="font-medium">{booking.passengerName}</p>
                </div>

                {/* Price */}
                <div className="text-center md:text-right mt-3 md:mt-0">
                  <p className="text-xl font-bold text-yellow-300">
                    ₹{booking.price}
                  </p>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Bookings;