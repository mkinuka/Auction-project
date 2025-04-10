import express, { Request, Response } from "express";
import { UserDto } from "../models/userDto.mjs";
import AuctionModel from "../models/auctionSchema.mjs";
import jwt from "jsonwebtoken";

export const newAuctionRouter = express.Router();
export const auctionRouter = express.Router();


newAuctionRouter.post("/", async (req: Request, res: Response) => {
  const { title, startingPrice } = req.body;
  const loginCookie = req.cookies.login;

  try {
    if (!loginCookie) {
      res.status(401).send("You must be logged in to create an auction");
    }
    if (!title || !startingPrice) {
      res.status(400).send("Missing required auction information");
    } else {
      const user = jwt.decode(loginCookie) as UserDto;
      const startTime = new Date();
      const endTimeDate = new Date(startTime.getTime() + 24 * 60 * 60 * 1000);

      const newAuction = await AuctionModel.create({
        title,
        startingPrice,
        endTime: endTimeDate,
        createdBy: user.name,
        auctionId: Date.now(),
      });
      res.status(200).json(newAuction);
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


auctionRouter.get("/", async (req: Request, res: Response) => {
  try {
    const auctions = await AuctionModel.find({});
    res.status(200).json(auctions);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


