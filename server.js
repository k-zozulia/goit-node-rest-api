import app from "./app.js";
import { connectDB } from "./db/sequelize.js";
import sequelize from "./db/sequelize.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB();

    await sequelize.sync({ alter: true });
    console.log("Database synchronized");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();