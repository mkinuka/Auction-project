import express from "express";
import { Server } from "socket.io";
import { createServer } from "node:http";
import cors from "cors";
import dotenv from "dotenv";
import { userRouter } from "./routes/userRoute.mjs";

dotenv.config();
const port = process.env.PORT || 3000;
const dbUrl = process.env.dbUrl;

const app = express();

app.use(cors());

//skapa en node server
const server = createServer(app);

//skapa en socket (io)
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.get("/", (_, res) => {
  res.status(200).send;
});

io.on("connection", (socket) => {
  console.log("a user connected");
});

server.listen(port, async () => {
  console.log("the api is up and running");
});
