import { useState } from "react";
import API from "../api";

function Home() {
  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
  });

  const [results, setResults] = useState([]);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔍 Search API
  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const res = await API.get(
        `/routes/search?from=${form.from}&to=${form.to}&date=${form.date}`
      );
      setResults(res.data);
    } catch (error) {
      alert("Error fetching routes");
    }
  };

  // 🎟️ Booking API
  const handleBooking = async (route) => {
    try {
      await API.post("/bookings", {
        from: route.from,
        to: route.to,
        date: route.date,
        price: route.price,
        passengerName: "Guest User",
      });

      alert("🎟️ Booking successful!");
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">

      {/* 🔵 Hero Section */}
      <div className="flex flex-col items-center justify-center text-center pt-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          Find Your Perfect Journey ✈️
        </h1>
        <p className="mt-3 text-gray-200">
          Book tickets easily & travel smarter
        </p>
      </div>

      {/* 🔍 Search Card */}
      <div className="max-w-5xl mx-auto mt-10 px-4">
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-xl p-6">

          <form
            onSubmit={handleSearch}
            className="grid md:grid-cols-4 gap-4"
          >
            <input
              type="text"
              name="from"
              placeholder="From"
              className="p-3 rounded-lg bg-white/90 text-black outline-none focus:ring-2 focus:ring-white"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="to"
              placeholder="To"
              className="p-3 rounded-lg bg-white/90 text-black outline-none focus:ring-2 focus:ring-white"
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="date"
              className="p-3 rounded-lg bg-white/90 text-black outline-none focus:ring-2 focus:ring-white"
              onChange={handleChange}
              required
            />

            <button className="bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-200 transition">
              Search
            </button>
          </form>

        </div>
      </div>

      {/* 🎟️ Results */}
      <div className="max-w-5xl mx-auto mt-10 px-4 pb-20">

        {results.length === 0 ? (
          <p className="text-center text-gray-200 mt-10">
            No routes found. Try searching 🚀
          </p>
        ) : (
          <div className="space-y-4">

            {results.map((route, index) => (
              <div
                key={index}
                className="bg-white text-black rounded-xl shadow-lg p-5 flex flex-col md:flex-row justify-between items-center hover:scale-[1.02] transition"
              >
                {/* Route Info */}
                <div>
                  <p className="text-lg font-semibold">
                    {route.from} → {route.to}
                  </p>
                  <p className="text-sm text-gray-500">{route.date}</p>
                </div>

                {/* Price + Book */}
                <div className="text-center md:text-right mt-3 md:mt-0">
                  <p className="text-xl font-bold text-blue-600">
                    ₹{route.price}
                  </p>

                  <button
                    onClick={() => handleBooking(route)}
                    className="mt-2 bg-green-600 hover:bg-green-700 transition text-white px-4 py-1 rounded-lg"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Home;