import User from "../models/userSchema.mjs";
import bcrypt from "bcryptjs";
import { convertUserDbToUserDto } from "./userController.mjs";

export const login = async (email: string, password: string) => {
  const foundUser = await User.findOne({ email: email });
  if (!foundUser) {
    throw new Error("User with email " + email + " not found");
  }

  const passwordIsValid = await bcrypt.compare(password, foundUser.password);
  if (passwordIsValid) {
    return convertUserDbToUserDto(foundUser);
  } else {
    return null;
  }
};
