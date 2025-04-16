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
import { Bid, Bids } from "./models/bids.mjs";
import { stat } from "node:fs";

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

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

app.get("/", (_, res) => {
  res.status(200).send("API is running");
});

io.on("connection", async (socket) => {
  console.log("A user has connected:", socket.id);

  const cookies = cookie.parse(socket.handshake.headers.cookie || "");
  const loginCookie = cookies.login;
  console.log("Login cookie:", loginCookie);
  const auctions = await AuctionModel.find();

  socket.on("joinRoom", async (room: string) => {
    socket.join(String(room));
    const auction = await AuctionModel.findOne({ auctionId: Number(room) });

    // const auction = await AuctionModel.findOne({ auctionId: Number(room) });
    if (!auction) {
      console.error("Auction not found for room:", room);
      return;
    }

    socket.emit("auctionInfo", auction.bids);
    console.log("Emitting auctionInfo to frontend:", auction.bids);
  });

  socket.on("placeBid", async (bidAmount: number, room: number) => {
    const auctionToUpdate = await AuctionModel.findOne({
      auctionId: Number(room),
    });
    console.log(`Received bid: ${bidAmount} for room: ${room}`);
    console.log("Auction found:", auctionToUpdate);
    if (auctionToUpdate && loginCookie) {
      const user = jwt.decode(loginCookie) as UserDto;
      console.log("Decoded user:", user);

      // if (auctionToUpdate.createdBy === user.name) {
      //   return socket.emit(
      //     "error",
      //     "You cannot bid on your own auction dumbass!!!"
      //   );
      // }

      const highestBid =
        auctionToUpdate.bids.length > 0
          ? auctionToUpdate.bids[0].amount
          : auctionToUpdate.startingPrice;

      if (
        auctionToUpdate.bids.length === 0 &&
        bidAmount < auctionToUpdate.startingPrice
      ) {
        return socket.emit(
          "error",
          "Your bid must be equal to or higher than the starting price."
        );
      }

      if (auctionToUpdate.bids.length > 0 && bidAmount <= highestBid) {
        return socket.emit(
          "error",
          "Your bid must be higher than the current highest bid."
        );
      }

      const newBid: Bid = {
        user: user.name,
        amount: bidAmount,
        time: new Date(),
      };
      console.log("New bid:", newBid);
      auctionToUpdate.bids.push(newBid);
      console.log("Updated bids array:", auctionToUpdate.bids);
      await auctionToUpdate.save();

      io.to(String(room)).emit("bidReceived", newBid);
    }
  });

  socket.on("endAuction", async (room: string) => {
    const auctionToEnd = await AuctionModel.findById(room);

    if (auctionToEnd) {
      auctionToEnd.endTime = new Date();
      await auctionToEnd.save();

      io.to(room).emit("auctionEnded", auctionToEnd);
    }
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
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
