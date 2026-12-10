import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";

mongoose.Promise = global.Promise;

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Portfolio Assignment 3 API.",
  });
});

const startServer = async () => {
  try {
    if (!config.mongoUri || !config.jwtSecret) {
      throw new Error("Missing environment variables");
    }

    await mongoose.connect(config.mongoUri);

    console.log("Connected to the database!");

    app.listen(config.port, () => {
      console.log(`Server started on port ${config.port}.`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.name, error.message);
    process.exit(1);
  }
};

startServer();