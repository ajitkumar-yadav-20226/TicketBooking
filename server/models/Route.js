import mongoose from "mongoose";

const routeSchema = new mongoose.Schema(
  {
    from: String,
    to: String,
    date: String,
    price: Number,
  },
  { timestamps: true }
);

const Route = mongoose.model("Route", routeSchema);

export default Route;