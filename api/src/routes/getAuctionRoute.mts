import express, { Request, Response } from "express";
import AuctionModel from "../models/auctionSchema.mjs";

export const getOneAuctionRouter = express.Router();
export const deleteAuctionRouter = express.Router();

    getOneAuctionRouter.get("/:id", async (req: Request, res: Response) => {
        const auctionId = Number(req.params.id);
        const auction = await AuctionModel.findOne({ auctionId });
        res.status(200).json(auction);
      });


      deleteAuctionRouter.delete("/:id", async (req: Request, res: Response) => {
        const auctionId = Number(req.params.id);
        const auction = await AuctionModel.findOneAndDelete({ auctionId });
        res.status(200).json(auction);
      })