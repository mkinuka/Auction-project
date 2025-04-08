import express, { json } from "express";
import { Server } from "socket.io";
import { createServer } from "node:http";
import cors from "cors";
import dotenv from "dotenv";
import { userRouter } from "./routes/userRoute.mjs";
import mongoose from "mongoose";
import { loginRouter } from "./routes/loginRoute.mjs";
import cookie from "cookie"
import cookieParser from "cookie-parser";

dotenv.config();
const port = process.env.PORT || 3000;
const dbUrl = process.env.dbURL;

if (!dbUrl) {
  throw new Error("No database url found in .env file");
}

const app = express();
app.use(json());
app.use(cookieParser())
app.use(
  cors({
    credentials: true,
    // origin: "http://localhost:5173",
    origin: true,

  })
);


app.use("/users", userRouter);
app.use("/login", loginRouter);


// skapa Node server
const server = createServer(app);

// skapa socket (io)
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.get("/", (_, res) => {
  res.status(200).send("API is running");
});

server.listen(port, async () => {
  try {
    await mongoose.connect(dbUrl);
    console.log("API up and running, connected to DB");
  } catch (error) {
    console.error("Database connection error:", error);
  }
});

// app.use("/login", loginRouter);

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});


