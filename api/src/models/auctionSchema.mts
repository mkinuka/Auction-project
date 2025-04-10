import { model, Schema } from "mongoose";

// Schema för enskilda bud
const bidSchema = new Schema({
  user: { type: String, required: true },
  amount: { type: Number, required: true },
  time: { type: Date, default: Date.now },
});

// Schema för auktioner
const auctionSchema = new Schema({
  title: { type: String, required: true },
  startingPrice: { type: Number, required: true },
  bids: { type: [bidSchema], default: [] },
  endTime: { type: Date, required: true },
  createdBy: { type: String, required: true },
  auctionId: { type: Number, required: true, unique: true }
});

const AuctionModel = model("auction", auctionSchema);

export default AuctionModel;
