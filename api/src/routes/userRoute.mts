import express, { Request, Response } from "express";
import { createUser } from "../controllers/userController.mjs";

export const userRouter = express.Router();

userRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).send("Name, email and password are required to register");
    } else {
      const user = await createUser(name, email, password);
      res.status(201).json(user);
    }
  } catch (error) {
    res.status(500).send("error");
  }
});
