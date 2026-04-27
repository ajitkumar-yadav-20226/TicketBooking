import routes from "../data/routes.js";

// GET /api/routes/search
export const searchRoutes = async (req, res) => {
  const { from, to, date } = req.query;

  try {
    const results = routes.filter((route) => {
      return (
        route.from.toLowerCase() === from.toLowerCase() &&
        route.to.toLowerCase() === to.toLowerCase() &&
        route.date === date
      );
    });

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};