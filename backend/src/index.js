import app from "./app.js";
import { connectDB } from "./db.js";

const PORT = process.env.PORT || 5050;

connectDB().catch((err) => {
  console.warn("Initial DB connection warning:", err.message);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});


