import express, { json, Request, Response } from "express";
import { Server } from "socket.io";
import { createServer } from "node:http";
import cors from "cors";
import dotenv from "dotenv";
import { userRouter } from "./routes/userRoute.mjs";
import mongoose from "mongoose";
import { loginRouter } from "./routes/loginRoute.mjs";
import cookie from "cookie";
import cookieParser from "cookie-parser";
import AuctionModel from "./models/auctionSchema.mjs";
import jwt from "jsonwebtoken";
import { UserDto } from "./models/userDto.mjs";
import { newAuctionRouter } from "./routes/newAuction.mjs";
import { getOneAuctionRouter } from "./routes/getAuctionRoute.mjs";
import { auctionRouter } from "./routes/newAuction.mjs";

dotenv.config();
const port = process.env.PORT || 3000;
const dbUrl = process.env.dbURL;

if (!dbUrl) {
  throw new Error("No database url found in .env file");
}

const app = express();
app.use(json());
app.use(cookieParser());
app.use(
  cors({
    credentials: true,
    origin: true,
  })
);

app.use("/user", userRouter);
app.use("/login", loginRouter);
app.use("/newAuction", newAuctionRouter);
app.use("/auctions", auctionRouter);
app.use("/getOne", getOneAuctionRouter);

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

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

io.on("connection", async (socket) => {
  console.log("A user has connected:", socket.id);

  const cookies = cookie.parse(socket.handshake.headers.cookie || "");
  const loginCookie = cookies.login;

  const auctions = await AuctionModel.find();

  socket.emit("auctionList", auctions);

  socket.on("joinRoom", async (room: string) => {
    socket.join(room);

    const auction = await AuctionModel.findOne({ name: room });
    socket.emit("auctionInfo", auction);
  });

  socket.on("placeBid", async (bidAmount: number, room: string) => {
    const auctionToUpdate = await AuctionModel.findOne({ name: room });

    if (auctionToUpdate && loginCookie) {
      const user = jwt.decode(loginCookie) as UserDto;

      if (auctionToUpdate.createdBy === user.name) {
        return socket.emit("Oops! You can't bid on your own auction");
      }

      const newBid = {
        user: user.name,
        amount: bidAmount,
        time: new Date(),
      };

      auctionToUpdate.bids.push(newBid);
      auctionToUpdate.bids.sort((a, b) => b.amount - a.amount); // Sorterar bud (högsta pris först)
      await auctionToUpdate.save();

      io.to(room).emit("bidReceived", newBid); // Meddelar alla användare i auktionen om det nya budet
    }
  });

  socket.on("endAuction", async (room: string) => {
    const auctionToEnd = await AuctionModel.findById(room);

    if (auctionToEnd) {
      auctionToEnd.endTime = new Date(); // Markerar auktionen som avslutad
      await auctionToEnd.save();

      io.to(room).emit("auctionEnded", auctionToEnd); // Meddelar alla användare i auktionen om att den är avslutad
    }
  });
});

server.listen(port, async () => {
  try {
    await mongoose.connect(dbUrl);
    console.log("API up and running, connected to DB");
  } catch (error) {
    console.error("Database connection error:", error);
  }
});
