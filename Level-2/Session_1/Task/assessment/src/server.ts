import { setServers } from "node:dns";

setServers(["8.8.8.8", "8.8.4.4"]);
import "dotenv/config";
import app from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 3000;

const startServer = async (): Promise<void> => {
  // TODO: await connectDB()
  await connectDB()
  
  // TODO: app.listen(PORT, ...) and log the URL
  app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
};

startServer();
