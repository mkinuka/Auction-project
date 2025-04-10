import express, { Request, Response } from "express";
import { UserDto } from "../models/userDto.mjs";
import AuctionModel from "../models/auctionSchema.mjs";
import jwt from "jsonwebtoken";

export const getOneAuctionRouter = express.Router();

    getOneAuctionRouter.get("/:id", async (req: Request, res: Response) => {
        const auctionId = Number(req.params.id);
        const auction = await AuctionModel.findOne({ auctionId });
        res.status(200).json(auction);
        
      });