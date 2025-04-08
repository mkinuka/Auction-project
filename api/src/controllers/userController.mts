import { InferSchemaType } from "mongoose";
import User from "../models/userSchema.mjs";
import { UserDto } from "../models/userDto.mjs";
import bcrypt, { genSalt } from "bcrypt"

type UserType = InferSchemaType<typeof User.schema>;

const convertUserDbToUserDto = (userFromDb: UserType): UserDto => {
  return {
    id: userFromDb.id,
    name: userFromDb.name,
    email: userFromDb.email,
  } satisfies UserDto;
};

export const createUser = async (
  name: string,
  email: string,
  password: string
): Promise<UserDto> => {

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    id: Date.now(),
    name: name,
    email: email,
    password: hashedPassword,
  });
  const dto = convertUserDbToUserDto(newUser);
  return dto;
};
