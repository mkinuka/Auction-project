export type Bids = {
  user: string;
  bid: Bids[];
}

export type Bid = {
  user: string;
  amount: number;
  time: Date;
}