import express from "express";
import { ENV } from "./config/env.js";            // if you have this
import { router as favoritesRoute } from "./routes/favoritesRoute.js";
import job from "./config/cron.js";

const app = express();
const port = ENV?.PORT ?? process.env.PORT ?? 5001;


app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true });
});

app.use("/api/favorites", favoritesRoute); 

const startServer = async () => {
    try {
        await connectDB();
        if (ENV.NODE_ENV !== "production"){
            app.listen(ENV.PORT, () => console.log(`Server is running on port: ${ENV.PORT}`));
        }
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();

//for versel
export default app;