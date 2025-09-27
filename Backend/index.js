 
import dotenv from "dotenv";
import connectDb from "./config/database.js";
import userRoute from "./routes/userRoute.js";
import messageRoute from "./routes/messageRoute.js";
import { app, server } from "./Socket/socket.js";

dotenv.config();

const PORT = process.env.PORT || 8080;

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

// Default route
app.get("/", (req, res) => {
    res.send("ChatApp Backend is running....");
});

// Connect to database & start server
connectDb();
server.listen(PORT, () => console.log(`Server listening at port ${PORT}`));
