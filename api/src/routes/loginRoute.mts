import express, { Request, Response } from "express";
import { login } from "../controllers/loginController.mjs";
import jwt from "jsonwebtoken";

export const loginRouter = express.Router();

loginRouter.post("/", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      res.status(400).send("Missing email or password");
    } else {
      const loggedInUser = await login(email, password);

      if (!loggedInUser) {
        res.status(400).json({ message: "Invalid email or password" });
      } else {
        const token = jwt.sign(loggedInUser, "secretKey");

        const currentDate = new Date();
        currentDate.setHours(currentDate.getHours() + 1);
        res.cookie("login", token, {
          httpOnly: true,
          expires: currentDate,
        });
        res.status(200).json(loggedInUser);
      }
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});
