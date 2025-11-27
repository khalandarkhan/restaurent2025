import app from "./app.js";
import dotenv from "dotenv";
import { connect } from "./Database/connection.js";

dotenv.config(); // load .env

const PORT = process.env.PORT || 3000;

// use an async self-invoking start up so we can await any connection
(async function start() {
  try {
    await connect();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
})();